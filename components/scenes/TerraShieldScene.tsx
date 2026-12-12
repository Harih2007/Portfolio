import { ACID, BOARD, PANEL, PAPER, vars } from "./shared";

const HOTSPOT = { x: 172, y: 196 };

// Sightings spread outward from the hotspot in rings. Deterministic, so the
// server and client render the same map.
const SIGHTINGS = [1, 2, 3, 4].flatMap((ring) => {
  const count = 4 + ring * 3;
  return Array.from({ length: count }, (_, j) => {
    const angle = (j / count) * Math.PI * 2 + ring * 0.7;
    const radius = 16 * ring + 5 * Math.sin(j * 12.9898 + ring * 78.233);
    return {
      x: (HOTSPOT.x + Math.cos(angle) * radius * 1.2).toFixed(1),
      y: (HOTSPOT.y + Math.sin(angle) * radius * 0.82).toFixed(1),
      r: (2.6 - ring * 0.35).toFixed(2),
      delay: (ring * 0.55 + (j % 3) * 0.14).toFixed(2),
      opacity: (1 - ring * 0.14).toFixed(2),
    };
  });
});

const PINS = [
  { x: 240, y: 150, delay: "2.5s" },
  { x: 108, y: 238, delay: "3.1s" },
  { x: 214, y: 268, delay: "3.7s" },
];

export default function TerraShieldScene() {
  return (
    <svg {...BOARD} aria-hidden="true">
      <defs>
        <linearGradient id="ts-sweep" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={ACID} stopOpacity="0" />
          <stop offset="1" stopColor={ACID} stopOpacity="0.16" />
        </linearGradient>
      </defs>

      {/* Terrain contours */}
      <g fill="none" stroke={PAPER} strokeWidth="1">
        <ellipse cx="170" cy="200" rx="162" ry="114" transform="rotate(-16 170 200)" strokeOpacity="0.1" />
        <ellipse cx="175" cy="198" rx="124" ry="85" transform="rotate(-19 175 198)" strokeOpacity="0.14" />
        <ellipse cx="170" cy="197" rx="87" ry="58" transform="rotate(-13 170 197)" strokeOpacity="0.18" />
        <ellipse cx="175" cy="195" rx="51" ry="32" transform="rotate(-21 175 195)" strokeOpacity="0.22" />
        <ellipse cx="324" cy="92" rx="76" ry="49" transform="rotate(22 324 92)" strokeOpacity="0.1" />
        <ellipse cx="328" cy="90" rx="45" ry="27" transform="rotate(17 328 90)" strokeOpacity="0.16" />
        <ellipse cx="58" cy="64" rx="58" ry="35" transform="rotate(-30 58 64)" strokeOpacity="0.09" />
        <ellipse cx="344" cy="300" rx="66" ry="40" transform="rotate(-24 344 300)" strokeOpacity="0.09" />
      </g>

      {/* Outbreak pulses out from the hotspot */}
      <g fill="none" stroke={ACID} strokeWidth="1.2">
        {[0, 1].map((i) => (
          <ellipse
            key={i}
            cx={HOTSPOT.x}
            cy={HOTSPOT.y}
            rx={i === 0 ? 96 : 60}
            ry={i === 0 ? 66 : 41}
            opacity="0.12"
            className="sc-ring"
            style={vars({ "--delay": `${i * -1.75}s`, "--dur": "3.5s" })}
          />
        ))}
      </g>
      {SIGHTINGS.map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill={ACID}
          fillOpacity={s.opacity}
          className="sc-t-dot"
          style={vars({ "--delay": `${s.delay}s` })}
        />
      ))}
      <circle cx={HOTSPOT.x} cy={HOTSPOT.y} r="11" fill={ACID} fillOpacity="0.2" className="sc-pulse" />
      <circle cx={HOTSPOT.x} cy={HOTSPOT.y} r="4.5" fill={ACID} />
      <path d="M168 191L132 150h-8" fill="none" stroke={ACID} strokeOpacity="0.6" strokeWidth="1" />
      <text x="120" y="153" textAnchor="end" fontSize="8" fill={ACID}>
        HOTSPOT
      </text>

      {/* Satellite scan passes over */}
      <g className="sc-t-sweep">
        <rect x="160" y="0" width="70" height="360" fill="url(#ts-sweep)" />
        <path d="M230 0v360" stroke={ACID} strokeOpacity="0.75" strokeWidth="1" />
        <path d="M224 46h12M224 314h12" stroke={ACID} strokeWidth="1.5" />
      </g>

      {/* Alert pins drop in */}
      {PINS.map((pin) => (
        <g key={pin.delay} transform={`translate(${pin.x} ${pin.y})`}>
          <g className="sc-t-pin" style={vars({ "--delay": pin.delay })}>
            <path
              d="M0 0c-7-8-8-12-8-16a8 8 0 1 1 16 0c0 4-1 8-8 16z"
              fill={PANEL}
              stroke={PAPER}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="-16" r="2.6" fill={ACID} />
          </g>
        </g>
      ))}

      <text x="28" y="316" fontSize="7.5" fill={PAPER} fillOpacity="0.45">
        SAT · VEGETATION SCAN
      </text>
    </svg>
  );
}
