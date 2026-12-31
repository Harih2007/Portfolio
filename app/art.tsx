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
      <path d="M30 44Q27 8 68 6Q112 2 118 44C165 54 148 80 77 82S-25 55 30 44Z" />
      <path d="M30 34Q64 54 116 32L119 47Q81 69 29 49Z" fill="currentColor" />
      <path
        strokeWidth="2"
        d="M41 27l5-7m-1 11 10-14m-12 5 11 8m48-11 6 9M15 61l8-5m0 9 7-5m91 6 9-7m-103 13q41 13 90 0M57 13q18-6 32-1"
      />
    </svg>
  );
}
const glyphs = [
  "M0 0H101V107H206V0H307V300H206V187H101V300H0Z",
  "M310 300L412 0H546L648 300H542L528 250H426L412 300ZM445 180H509L477 68Z",
  "M651 300V0H834C974 0 971 160 895 181L963 300H849L797 200H751V300ZM751 76V132H809C854 132 852 76 809 76Z",
  "M970 0H1072V300H970Z",
];

// Spring the control points of each glyph while its baseline stays on the paper.
function flex(path: SVGPathElement, amount: number) {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const start = Number(path.dataset.flex || 0);
  const velocity = Number(path.dataset.velocity || 0);
  cancelAnimationFrame(Number(path.dataset.raf));
  const d = path.dataset.original!;
  const center = Number(path.dataset.mid);
  const startTime = performance.now();
  function frame(now: number) {
    const t = (now - startTime) / 1000,
      delta = start - amount;
    const decay = Math.exp(-10 * t),
      cos = Math.cos(14 * t),
      sin = Math.sin(14 * t),
      b = (velocity + 10 * delta) / 14;
    const x = t > 0.8 ? amount : amount + decay * (delta * cos + b * sin);
    path.dataset.flex = String(x);
    path.dataset.velocity = String(
      t > 0.8 ? 0 : decay * 14 * (-delta * sin + b * cos) - 10 * (x - amount),
    );
    const pull = Number(path.dataset.pull || 0);
    const point = (px: number, py: number) => [
      px +
        pull * x * (1 - py / 300) +
        (center - px) * 0.065 * x * (1 - py / 300) +
        x * (Math.cos(py / 100) * 9 + 3),
      py - x * 26 * (1 - py / 300),
    ];
    let px = 0,
      py = 0,
      out = "";
    for (const match of d.matchAll(/([MLHVCZ])([0-9 ]*)/g)) {
      const coords = match[2].trim().split(" ").map(Number);
      const cmd = match[1];
      if (cmd === "Z") {
        out += "Z";
        continue;
      }
      if (cmd === "H") coords.push(py);
      if (cmd === "V") coords.unshift(px);
      if (cmd === "C") {
        out += "C";
        for (let i = 0; i < 6; i += 2)
          out += point(coords[i], coords[i + 1]).join(" ") + " ";
      } else if (cmd === "M")
        out += "M" + point(coords[0], coords[1]).join(" ");
      else {
        const tx = coords[0],
          ty = coords[1];
        out +=
          "Q" +
          point((px + tx) / 2, (py + ty) / 2).join(" ") +
          " " +
          point(tx, ty).join(" ");
      }
      px = coords.at(-2)!;
      py = coords.at(-1)!;
    }
    path.setAttribute("d", x === 0 ? d : out);
    if (t < 0.8) path.dataset.raf = String(requestAnimationFrame(frame));
  }
  frame(startTime);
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
          data-original={d}
          data-mid={[153, 477, 802, 1021][i]}
          fillRule="evenodd"
          fill="currentColor"
          d={d}
          onPointerEnter={(e) => {
            if (interactive && e.pointerType === "mouse") {
              const rect = e.currentTarget.getBoundingClientRect();
              e.currentTarget.dataset.pull = String(
                ((e.clientX - rect.left) / rect.width - 0.5) * 38,
              );
              flex(e.currentTarget, 1);
            }
          }}
          onPointerMove={(e) => {
            if (!interactive || e.pointerType !== "mouse") return;
            const rect = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 38;
            if (Math.abs(x - Number(e.currentTarget.dataset.pull)) < 3) return;
            e.currentTarget.dataset.pull = String(x);
            flex(e.currentTarget, 1);
          }}
          onPointerLeave={(e) => {
            if (interactive) flex(e.currentTarget, 0);
          }}
          onPointerDown={(e) => {
            if (interactive && e.pointerType !== "mouse") {
              const node = e.currentTarget;
              const rect = node.getBoundingClientRect();
              node.dataset.pull = String(
                ((e.clientX - rect.left) / rect.width - 0.5) * 38,
              );
              flex(node, 1);
              setTimeout(() => flex(node, 0), 240);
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
