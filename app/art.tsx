import { glyphs, brim, band } from "./identity";
export function Hat() {
  return (
    <svg
      viewBox="0 0 150 89"
      className="hat"
      aria-hidden="true"
      fill="var(--paper)"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={brim} />
      <path d={band} fill="currentColor" />
      <path
        strokeWidth="2"
        d="M41 27l5-7m-1 11 10-14m-12 5 11 8m48-11 6 9M15 61l8-5m0 9 7-5m91 6 9-7m-103 13q41 13 90 0M57 13q18-6 32-1"
      />
    </svg>
  );
}

// Parse the lettering once. Each control point keeps its response to the
// spring and to sideways movement, so a frame only interpolates coordinates.
const shapes = glyphs.map((d, index) => {
  const center = [153, 477, 802, 1021][index];
  const points: {
    cmd: string;
    x: number;
    y: number;
    bend: number;
    weight: number;
  }[] = [];
  let x = 0,
    y = 0;
  function push(cmd: string, px: number, py: number) {
    // Let the top edge follow the pointer and keep the baseline on the page.
    const height = 1 - py / 300;
    const weight = height * (0.58 + 0.42 * height);
    points.push({
      cmd,
      x: px,
      y: py,
      weight,
      bend: ((center - px) * 0.065 + Math.cos(py / 100) * 9 + 3) * weight,
    });
  }
  for (const [, cmd, raw] of d.matchAll(/([MLHVCZ])([0-9 ]*)/g)) {
    if (cmd === "Z") {
      points[points.length - 1].cmd += "Z";
      continue;
    }
    const coords = raw.trim().split(" ").map(Number);
    if (cmd === "H") coords.push(y);
    if (cmd === "V") coords.unshift(x);
    if (cmd === "C") {
      for (let i = 0; i < 6; i += 2)
        push(i ? " " : "C", coords[i], coords[i + 1]);
    } else if (cmd === "M") push(cmd, coords[0], coords[1]);
    else {
      push("Q", (x + coords[0]) / 2, (y + coords[1]) / 2);
      push(" ", coords[0], coords[1]);
    }
    x = coords.at(-2)!;
    y = coords.at(-1)!;
  }
  return points;
});

type Spring = {
  amount: number;
  speed: number;
  pull: number;
  aim: number;
  target: number;
  left: number;
  width: number;
  frame: number;
  last: number;
};
const springs = new WeakMap<SVGPathElement, Spring>();
const touchReleases = new WeakMap<SVGPathElement, number>();
let reducedMotion: MediaQueryList | undefined;
function flex(
  path: SVGPathElement,
  index: number,
  clientX?: number,
  enter = false,
) {
  reducedMotion ??= matchMedia("(prefers-reduced-motion:reduce)");
  if (reducedMotion.matches) return;
  clearTimeout(touchReleases.get(path));
  touchReleases.delete(path);
  let state = springs.get(path);
  if (!state) {
    state = {
      amount: 0,
      speed: 0,
      pull: 0,
      aim: 0,
      target: 0,
      left: 0,
      width: 1,
      frame: 0,
      last: 0,
    };
    springs.set(path, state);
  }
  const s = state;
  if (enter) {
    const bounds = path.getBoundingClientRect();
    s.left = bounds.left;
    s.width = Math.max(1, bounds.width);
  }
  s.target = clientX === undefined ? 0 : 1;
  if (clientX !== undefined)
    s.aim = Math.max(
      -19,
      Math.min(19, ((clientX - s.left) / s.width - 0.5) * 38),
    );
  if (s.frame) return;
  s.last = performance.now();
  function frame(now: number) {
    s.frame = 0;
    if (!path.isConnected) return;
    if (reducedMotion?.matches) {
      path.setAttribute("d", glyphs[index]);
      springs.delete(path);
      return;
    }
    const dt = Math.min(0.05, Math.max(0, (now - s.last) / 1000));
    s.last = now;
    const delta = s.amount - s.target,
      decay = Math.exp(-10 * dt),
      c = Math.cos(14 * dt),
      sin = Math.sin(14 * dt);
    const b = (s.speed + 10 * delta) / 14;
    s.amount = s.target + decay * (delta * c + b * sin);
    s.speed = decay * 14 * (-delta * sin + b * c) - 10 * (s.amount - s.target);
    s.pull += (s.aim - s.pull) * (1 - Math.exp(-24 * dt));
    const resting =
      Math.abs(s.amount - s.target) < 0.001 &&
      Math.abs(s.speed) < 0.015 &&
      Math.abs(s.pull - s.aim) < 0.04;
    if (resting) {
      s.amount = s.target;
      s.speed = 0;
      s.pull = s.aim;
    }
    let out = "";
    if (s.amount)
      for (const pt of shapes[index]) {
        out +=
          pt.cmd[0] +
          (pt.x + (pt.bend + s.pull * pt.weight) * s.amount).toFixed(2) +
          " " +
          (pt.y - 26 * pt.weight * s.amount).toFixed(2) +
          (pt.cmd.endsWith("Z") ? "Z" : "");
      }
    path.setAttribute("d", out || glyphs[index]);
    if (!resting) s.frame = requestAnimationFrame(frame);
  }
  s.frame = requestAnimationFrame(frame);
}
export function Word({ interactive = false }) {
  return (
    <svg
      viewBox="0 0 1072 300"
      preserveAspectRatio="none"
      className={interactive ? "word bend" : "word"}
      aria-label="Hari"
      role="img"
    >
      {glyphs.map((d, i) => (
        <path
          key={i}
          fillRule="evenodd"
          fill="currentColor"
          d={d}
          onPointerEnter={(e) => {
            if (interactive && e.pointerType === "mouse")
              flex(e.currentTarget, i, e.clientX, true);
          }}
          onPointerMove={(e) => {
            if (interactive && e.pointerType === "mouse")
              flex(e.currentTarget, i, e.clientX);
          }}
          onPointerLeave={(e) => {
            if (interactive) flex(e.currentTarget, i);
          }}
          onPointerCancel={(e) => {
            if (interactive) flex(e.currentTarget, i);
          }}
          onPointerDown={(e) => {
            if (interactive && e.pointerType !== "mouse") {
              const node = e.currentTarget;
              flex(node, i, e.clientX, true);
              touchReleases.set(
                node,
                window.setTimeout(() => flex(node, i), 260),
              );
            }
          }}
        />
      ))}
    </svg>
  );
}
export function Ribbon() {
  const d = "M-100 177 C250 -50 475 159 741 159 S1220 -25 1540 121";
  return (
    <svg
      className="ribbon"
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <path id="wave" d={d} />
      </defs>
      <use href="#wave" fill="none" stroke="currentColor" strokeWidth="80" />
      <use
        href="#wave"
        fill="none"
        stroke="var(--paper)"
        strokeWidth="68"
        strokeDasharray="7 6"
      />
      <use href="#wave" fill="none" stroke="currentColor" strokeWidth="66" />
      <text
        fill="var(--paper)"
        dy="11"
        fontSize="32"
        fontFamily="var(--script)"
      >
        <textPath
          href="#wave"
          startOffset="-600"
          textLength="2400"
          lengthAdjust="spacingAndGlyphs"
        >
          {Array(4)
            .fill("✦　Cybersecurity　✦　Polyglot　✦　AI Builder　")
            .join("")}
          <animate
            attributeName="startOffset"
            from="-600"
            to="0"
            dur="14s"
            repeatCount="indefinite"
          />
        </textPath>
      </text>
    </svg>
  );
}
export function Stars() {
  return (
    <svg
      viewBox="0 0 100 90"
      className="stars"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M35 5Q34 36 6 42Q34 42 35 77Q38 45 63 40Q37 40 35 5ZM76 42Q77 59 61 65Q75 63 78 84Q78 67 93 63Q79 65 76 42Z" />
    </svg>
  );
}
export function Arrow({ down = false }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path
        d={down ? "M12 3v13m-6-6 6 6 6-6M4 17v4h16v-4" : "M5 19 19 5M5 5h14v14"}
      />
    </svg>
  );
}
