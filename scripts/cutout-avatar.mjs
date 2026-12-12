// Turns the opaque avatar renders (near-black background) into transparent
// cutouts for the hero, so the avatar can sit IN FRONT of the "HARI" type.
//
//   node scripts/cutout-avatar.mjs
//
// Reads  assets/avatar-source/avatar.png + avatar-blink.png
// Writes public/avatar.png + public/avatar-blink.png
//
// The matte is built once from the eyes-open frame and shared by both frames,
// so the silhouette cannot flicker during the blink crossfade.
// Uses the `sharp` that ships with Next.js.

import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(root, "assets", "avatar-source");
const OUT = path.join(root, "public");
const OUT_SIZE = 1200;

// Background statistics of the renders: flat, faintly noisy near-black.
const BG_MIN = 4.5;
const BG_MAX = 15;
const BG_STD = 3.4;
const WINDOW = 6; // radius of the texture window
const GLOW_REACH = 70; // how far the green rim haze may extend past the background

async function load(name) {
  const { data, info } = await sharp(path.join(SRC, name))
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { data, w: info.width, h: info.height };
}

async function buildAlpha({ data, w, h }) {
  const n = w * h;
  const m = new Float32Array(n); // brightest channel
  const green = new Uint8Array(n); // green-dominant pixel (rim light / haze)
  for (let i = 0; i < n; i++) {
    const r = data[i * 3];
    const g = data[i * 3 + 1];
    const b = data[i * 3 + 2];
    m[i] = Math.max(r, g, b);
    green[i] = g > 12 && g - Math.max(r, b) > 3 ? 1 : 0;
  }

  // Local mean / std-dev of brightness via integral images.
  const W1 = w + 1;
  const sum = new Float64Array(W1 * (h + 1));
  const sq = new Float64Array(W1 * (h + 1));
  for (let y = 0; y < h; y++) {
    let rs = 0;
    let rq = 0;
    for (let x = 0; x < w; x++) {
      const v = m[y * w + x];
      rs += v;
      rq += v * v;
      sum[(y + 1) * W1 + x + 1] = sum[y * W1 + x + 1] + rs;
      sq[(y + 1) * W1 + x + 1] = sq[y * W1 + x + 1] + rq;
    }
  }
  const flat = new Uint8Array(n); // looks like untouched background
  for (let y = 0; y < h; y++) {
    const y0 = Math.max(0, y - WINDOW);
    const y1 = Math.min(h, y + WINDOW + 1);
    for (let x = 0; x < w; x++) {
      const x0 = Math.max(0, x - WINDOW);
      const x1 = Math.min(w, x + WINDOW + 1);
      const area = (x1 - x0) * (y1 - y0);
      const s = sum[y1 * W1 + x1] - sum[y0 * W1 + x1] - sum[y1 * W1 + x0] + sum[y0 * W1 + x0];
      const q = sq[y1 * W1 + x1] - sq[y0 * W1 + x1] - sq[y1 * W1 + x0] + sq[y0 * W1 + x0];
      const mean = s / area;
      const std = Math.sqrt(Math.max(0, q / area - mean * mean));
      if (mean >= BG_MIN && mean <= BG_MAX && std <= BG_STD) flat[y * w + x] = 1;
    }
  }

  // 1 = background, 2 = glow haze, 0 = subject.
  const region = new Uint8Array(n);
  let queue = new Int32Array(n);
  let head = 0;
  let tail = 0;
  const seed = (i) => {
    if (flat[i] && !region[i]) {
      region[i] = 1;
      queue[tail++] = i;
    }
  };
  // Seed from the top and sides only: the figure is cropped by the bottom edge,
  // and dark folds in the blazer there must not count as background.
  for (let x = 0; x < w; x++) seed(x);
  for (let y = 0; y < h; y++) {
    seed(y * w);
    seed(y * w + w - 1);
  }
  const neighbours = (i, fn) => {
    const x = i % w;
    if (x > 0) fn(i - 1);
    if (x < w - 1) fn(i + 1);
    if (i >= w) fn(i - w);
    if (i < n - w) fn(i + w);
  };
  while (head < tail) {
    const i = queue[head++];
    neighbours(i, (j) => {
      if (!region[j] && flat[j]) {
        region[j] = 1;
        queue[tail++] = j;
      }
    });
  }

  // The texture window stops short of every edge. Close that band by growing
  // through pixels that are individually background-dark.
  let frontier = [];
  for (let i = 0; i < n; i++) if (region[i] === 1) frontier.push(i);
  for (let step = 0; step < WINDOW + 3 && frontier.length; step++) {
    const next = [];
    for (const i of frontier) {
      neighbours(i, (j) => {
        if (!region[j] && m[j] >= 3 && m[j] <= BG_MAX + 2 && !green[j]) {
          region[j] = 1;
          next.push(j);
        }
      });
    }
    frontier = next;
  }

  // Let the green rim haze join the outside, a bounded distance in.
  frontier = [];
  for (let i = 0; i < n; i++) if (region[i] === 1) frontier.push(i);
  for (let step = 0; step < GLOW_REACH && frontier.length; step++) {
    const next = [];
    for (const i of frontier) {
      neighbours(i, (j) => {
        if (!region[j] && green[j] && m[j] < 150) {
          region[j] = 2;
          next.push(j);
        }
      });
    }
    frontier = next;
  }

  // Drop specks: any piece of "subject" that is not attached to the figure,
  // or hangs on only by a bridge a few pixels wide. Erode, keep the largest
  // piece, then grow it back inside the original shape.
  const BRIDGE = 4;
  const core = new Uint8Array(n);
  for (let i = 0; i < n; i++) core[i] = region[i] === 0 ? 1 : 0;
  for (let step = 0; step < BRIDGE; step++) {
    const strip = [];
    for (let i = 0; i < n; i++) {
      if (!core[i]) continue;
      let edge = false;
      neighbours(i, (j) => {
        if (!core[j]) edge = true;
      });
      if (edge) strip.push(i);
    }
    for (const i of strip) core[i] = 0;
  }

  const label = new Int32Array(n);
  const sizes = [0];
  for (let start = 0; start < n; start++) {
    if (!core[start] || label[start]) continue;
    const id = sizes.length;
    let count = 0;
    head = 0;
    tail = 0;
    queue[tail++] = start;
    label[start] = id;
    while (head < tail) {
      const i = queue[head++];
      count++;
      neighbours(i, (j) => {
        if (core[j] && !label[j]) {
          label[j] = id;
          queue[tail++] = j;
        }
      });
    }
    sizes.push(count);
  }
  const largest = Math.max(...sizes);
  const keep = new Uint8Array(n);
  frontier = [];
  for (let i = 0; i < n; i++) {
    if (core[i] && sizes[label[i]] === largest) {
      keep[i] = 1;
      frontier.push(i);
    }
  }
  for (let step = 0; step < BRIDGE + 1 && frontier.length; step++) {
    const next = [];
    for (const i of frontier) {
      neighbours(i, (j) => {
        if (!keep[j] && region[j] === 0) {
          keep[j] = 1;
          next.push(j);
        }
      });
    }
    frontier = next;
  }
  for (let i = 0; i < n; i++) {
    if (region[i] === 0 && !keep[i]) region[i] = green[i] ? 2 : 1;
  }

  // Regularise the silhouette: blur the hard mask and re-threshold it, which
  // closes pinholes and notches along dark edges (the blazer shoulder) and
  // leaves a smooth, anti-aliased outline.
  const hard = Buffer.alloc(n);
  for (let i = 0; i < n; i++) hard[i] = region[i] === 0 ? 255 : 0;
  const soft = await sharp(hard, { raw: { width: w, height: h, channels: 1 } })
    .blur(2.4)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const stride = soft.info.channels;

  // Background is fully clear; haze becomes light whose opacity follows its brightness.
  const alpha = new Float32Array(n);
  const light = new Uint8Array(n); // pixel is rim haze rather than figure
  const ramp = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)));
  for (let i = 0; i < n; i++) {
    const figure = ramp(soft.data[i * stride] / 255, 0.36, 0.64);
    const haze = region[i] === 2 ? ramp(m[i], 30, 130) : 0;
    alpha[i] = Math.max(figure, haze);
    light[i] = haze > figure ? 1 : 0;
  }
  return { alpha, light };
}

async function write(frame, { alpha, light }, outName) {
  const { data, w, h } = frame;
  const n = w * h;
  const rgba = Buffer.alloc(n * 4);
  for (let i = 0; i < n; i++) {
    const a = alpha[i];
    let r = data[i * 3];
    let g = data[i * 3 + 1];
    let b = data[i * 3 + 2];
    // Translucent haze: un-premultiply so it reads as light over any backdrop.
    if (light[i] && a > 0 && a < 1) {
      r = Math.min(255, r / a);
      g = Math.min(255, g / a);
      b = Math.min(255, b / a);
    }
    rgba[i * 4] = r;
    rgba[i * 4 + 1] = g;
    rgba[i * 4 + 2] = b;
    rgba[i * 4 + 3] = Math.round(a * 255);
  }

  await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .resize(OUT_SIZE, OUT_SIZE, { kernel: "lanczos3" })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, outName));
}

const open = await load("avatar.png");
const blink = await load("avatar-blink.png");
if (open.w !== blink.w || open.h !== blink.h) {
  throw new Error("The two avatar frames must have identical dimensions.");
}
const matte = await buildAlpha(open);
await write(open, matte, "avatar.png");
await write(blink, matte, "avatar-blink.png");

const cleared = matte.alpha.reduce((acc, a) => acc + (a < 0.5 ? 1 : 0), 0) / matte.alpha.length;
console.log(`Cutouts written. ${(cleared * 100).toFixed(1)}% of the frame is transparent.`);
