// Regenerate the short, original interaction effects with node scripts/render-foley.mjs.
import { mkdirSync, writeFileSync } from "node:fs";
const out = new URL("../public/foley/", import.meta.url);
mkdirSync(out, { recursive: true });
const rate = 32000;
let seed = 9384;
function random() {
  seed = (1664525 * seed + 1013904223) >>> 0;
  return seed / 2147483648 - 1;
}
function render(kind) {
  const samples = new Float32Array(rate * 2);
  let size = 0;
  function voice(
    delay,
    length,
    from,
    to,
    level,
    type = "noise",
    attack = 0.004,
  ) {
    const start = Math.round(rate * delay),
      count = Math.round(length * rate);
    size = Math.max(size, start + count);
    let phase = 0,
      low = 0,
      high = 0;
    for (let i = 0; i < count; i++) {
      const t = i / rate,
        u = i / count;
      const freq = from * (to / from) ** u;
      phase += freq / rate;
      const r = random();
      low += (r - low) * (1 - Math.exp((-freq * 8) / rate));
      high += (r - high) * (1 - Math.exp((-freq * 2.3) / rate));
      const signal =
        type === "noise"
          ? 2 * (low - high)
          : type === "triangle"
            ? 4 * Math.abs(phase - Math.floor(phase + 0.5)) - 1
            : Math.sin(phase * 2 * Math.PI);
      const env =
        t < attack ? t / attack : (1 - (t - attack) / (length - attack)) ** 2.1;
      samples[start + i] += signal * level * env;
    }
  }
  function knock(time, pitch, size) {
    voice(time, 0.115, pitch, pitch * 0.49, size, "triangle");
    voice(time, 0.068, pitch * 6, pitch * 2, size * 0.9);
  }
  switch (kind) {
    case "hover":
      knock(0, 1130, 0.22);
      break;
    case "preview":
      knock(0, 550, 0.56);
      knock(0.12, 935, 0.48);
      voice(0.16, 0.55, 1200, 4000, 0.37, "noise", 0.06);
      for (const f of [525, 533, 790])
        voice(0.36, 0.9, f * 0.88, f * 1.06, 0.165, "sine", 0.1);
      voice(0.38, 0.83, 1900, 650, 0.31, "noise", 0.09);
      break;
    case "switch":
      knock(0, 520, 0.58);
      knock(0.085, 1060, 0.37);
      voice(0.09, 0.37, 750, 4550, 0.34, "noise", 0.075);
      break;
    case "stamp":
      voice(0, 0.2, 184, 58, 0.79, "sine");
      voice(0.005, 0.23, 1080, 240, 0.83);
      knock(0.08, 382, 0.27);
      break;
    case "pencil":
      voice(0, 0.145, 3600, 1100, 0.31, "noise", 0.017);
      voice(0.077, 0.087, 1900, 3800, 0.16);
      break;
    case "flight":
    case "paper":
      voice(0, 0.32, 800, 4600, 0.42, "noise", 0.045);
      voice(0.09, 0.29, 4800, 620, 0.31, "noise", 0.04);
      voice(0.159, 0.115, 3140, 1400, 0.24);
      if (kind === "flight") voice(0.2, 0.53, 460, 3900, 0.26, "noise", 0.14);
      break;
    case "whistle":
      for (const f of [472, 479, 705]) {
        voice(0, 0.8, f * 0.94, f * 1.065, 0.145, "sine", 0.115);
      }
      voice(0, 0.78, 1030, 2760, 0.27, "noise", 0.1);
      break;
    case "brake":
      voice(0, 0.58, 3250, 460, 0.33, "noise", 0.047);
      knock(0.24, 253, 0.24);
      break;
    case "rail":
      knock(0, 193, 0.28);
      knock(0.072, 298, 0.185);
      voice(0, 0.19, 450, 135, 0.24);
      break;
    case "chess":
      knock(0, 565, 0.6);
      knock(0.036, 336, 0.37);
      break;
    case "hit":
      voice(0, 0.19, 3200, 600, 0.6);
      voice(0, 0.127, 910, 238, 0.37, "sine");
      break;
    default:
      knock(0, 665, 0.34);
      knock(0.038, 401, 0.23);
  }
  const wav = Buffer.alloc(44 + size * 2);
  wav.write("RIFF");
  wav.writeUInt32LE(wav.length - 8, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(rate, 24);
  wav.writeUInt32LE(rate * 2, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(size * 2, 40);
  const trim =
    { hover: 0.35, rail: 0.57, pencil: 0.55, preview: 0.91 }[kind] ?? 0.78;
  for (let i = 0; i < size; i++)
    wav.writeInt16LE(
      Math.round(Math.tanh(samples[i] * 2.6) * trim * 32767),
      44 + i * 2,
    );
  writeFileSync(new URL(kind + ".wav", out), wav);
}
for (const name of [
  "wood",
  "paper",
  "pencil",
  "stamp",
  "whistle",
  "rail",
  "brake",
  "chess",
  "hit",
  "switch",
  "hover",
  "flight",
  "preview",
])
  render(name);
