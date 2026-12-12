import { ACID, BOARD, PANEL, PAPER, vars } from "./shared";

// Guidance path: from the user at the door, forward, then right to the backpack.
const PATH = Array.from({ length: 13 }, (_, i) => {
  const t = i / 12;
  const u = 1 - t;
  return {
    x: (u * u * 215 + 2 * u * t * 215 + t * t * 266).toFixed(1),
    y: (u * u * 264 + 2 * u * t * 170 + t * t * 163).toFixed(1),
  };
});

export default function MantisScene() {
  return (
    <svg {...BOARD} aria-hidden="true">
      {/* Room, seen from above. The gap in the bottom wall is the door. */}
      <g fill="none" stroke={PAPER} strokeWidth="1.5">
        <path d="M196 300H50V60h300v240H236" strokeOpacity="0.36" />
        <path d="M236 300a40 40 0 0 0-40-40" strokeOpacity="0.16" strokeDasharray="3 4" />
      </g>
      <g fill="none" stroke={PAPER} strokeOpacity="0.16" strokeWidth="1.2">
        <rect x="68" y="76" width="116" height="42" rx="8" />
        <path d="M68 90h116" />
        <rect x="78" y="156" width="96" height="84" rx="4" strokeDasharray="2 5" />
        <circle cx="126" cy="198" r="20" />
        <rect x="318" y="206" width="18" height="78" rx="2" />
        <path d="M318 232h18M318 258h18" />
        <path d="M258 60h60" strokeOpacity="0.5" strokeWidth="3" />
      </g>

      {/* Sonar from the user's position */}
      <g fill="none" stroke={ACID} strokeWidth="1.2">
        {[60, 105, 150].map((r, i) => (
          <circle
            key={r}
            cx="215"
            cy="278"
            r={r}
            opacity="0.14"
            className="sc-ring"
            style={vars({ "--delay": `${i * -1.5}s`, "--dur": "4.5s" })}
          />
        ))}
      </g>
      <path d="M215 278L187 206a78 78 0 0 1 56 0Z" fill={ACID} fillOpacity="0.07" />
      <circle cx="215" cy="278" r="9" fill={ACID} fillOpacity="0.18" />
      <circle cx="215" cy="278" r="4" fill={ACID} />

      {/* Guidance path draws itself, dot by dot */}
      {PATH.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="2"
          fill={ACID}
          className="sc-m-dot"
          style={vars({ "--delay": `${(i * 0.12).toFixed(2)}s` })}
        />
      ))}

      {/* The backpack */}
      <g
        transform="translate(292 160)"
        fill="none"
        stroke={PAPER}
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        <rect x="-11" y="-12" width="22" height="26" rx="6" fill={PAPER} fillOpacity="0.1" />
        <path d="M-5-12v-3a5 5 0 0 1 10 0v3" />
        <rect x="-6" y="1" width="12" height="8" rx="2" />
      </g>

      {/* Detection bracket locks on */}
      <path
        d="M268 144v-10h10M306 134h10v10M316 176v10h-10M278 186h-10v-10"
        fill="none"
        stroke={ACID}
        strokeWidth="2"
        strokeLinecap="square"
        className="sc-m-lock"
      />

      <g className="sc-m-label">
        <path d="M292 132v-14" stroke={ACID} strokeWidth="1" />
        <rect x="196" y="100" width="150" height="18" rx="2" fill={PANEL} stroke={ACID} strokeOpacity="0.55" />
        <text x="271" y="112.2" textAnchor="middle" fontSize="8.5" fill={ACID}>
          BACKPACK → TO YOUR RIGHT
        </text>
      </g>
    </svg>
  );
}
