import { ACID, BOARD, PAPER, vars } from "./shared";

interface FishSpec {
  id: string;
  x: number;
  y: number;
  scale: number;
  /** 1 swims right, -1 swims left */
  dir: 1 | -1;
  from: string;
  to: string;
  dur: string;
  delay: string;
  bob: string;
}

const FISH: FishSpec[] = [
  { id: "SARDINELLA · 94%", x: 150, y: 118, scale: 1, dir: 1, from: "-240px", to: "330px", dur: "17s", delay: "-6s", bob: "4.2s" },
  { id: "THUNNUS · 88%", x: 250, y: 200, scale: 1.35, dir: -1, from: "250px", to: "-340px", dur: "23s", delay: "-10s", bob: "5.4s" },
  { id: "RASTRELLIGER · 91%", x: 120, y: 274, scale: 0.78, dir: 1, from: "-210px", to: "360px", dur: "14s", delay: "-3s", bob: "3.6s" },
];

const BUBBLES = [
  { x: 86, y: 318, r: 2.2, dur: "7s", delay: "-1s" },
  { x: 196, y: 330, r: 1.6, dur: "9s", delay: "-5s" },
  { x: 302, y: 322, r: 2.6, dur: "8s", delay: "-3s" },
  { x: 348, y: 334, r: 1.4, dur: "6.5s", delay: "-2s" },
];

function Fish({ id, x, y, scale, dir, from, to, dur, delay, bob }: FishSpec) {
  // Box that follows the fish, in the fish's own units.
  const box = { x: -36 * scale, y: -19 * scale, w: 62 * scale, h: 38 * scale };
  const c = 7; // corner tick length

  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="sc-s-swim" style={vars({ "--from": from, "--to": to, "--dur": dur, "--delay": delay })}>
        <g className="sc-s-bob" style={vars({ "--dur": bob })}>
          {/* Mirrored for fish heading left; the label below stays readable. */}
          <g transform={`scale(${dir * scale} ${scale})`}>
            {/* Dotted tracking trail */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle
                key={i}
                cx={-46 - i * 11}
                cy={Math.sin(i * 1.3) * 3}
                r={1.7 - i * 0.18}
                fill={ACID}
                fillOpacity={0.75 - i * 0.12}
              />
            ))}
            <g fill={PAPER} fillOpacity="0.2" stroke={PAPER} strokeOpacity="0.6" strokeWidth="1" strokeLinejoin="round">
              <path d="M-20 0l-12-8 3 8-3 8z" vectorEffect="non-scaling-stroke" />
              <path d="M-2-8l6-7 4 7" vectorEffect="non-scaling-stroke" />
              <path d="M-22 0C-12-11 8-11 20 0 8 11-12 11-22 0z" vectorEffect="non-scaling-stroke" />
            </g>
            <circle cx="11" cy="-2" r="1.3" fill={PAPER} />
          </g>

          {/* Bounding box + ID */}
          <path
            d={`M${box.x} ${box.y + c}v${-c}h${c}M${box.x + box.w - c} ${box.y}h${c}v${c}M${box.x + box.w} ${box.y + box.h - c}v${c}h${-c}M${box.x + c} ${box.y + box.h}h${-c}v${-c}`}
            transform={dir === -1 ? `translate(${-(2 * box.x + box.w)} 0)` : undefined}
            fill="none"
            stroke={ACID}
            strokeWidth="1.4"
            strokeLinecap="square"
          />
          <text
            x={dir === -1 ? -(box.x + box.w) : box.x}
            y={box.y - 5}
            fontSize="7"
            fill={ACID}
          >
            {id}
          </text>
        </g>
      </g>
    </g>
  );
}

export default function SealScene() {
  return (
    <svg {...BOARD} aria-hidden="true">
      <defs>
        <linearGradient id="seal-water" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#0c2024" />
          <stop offset="0.55" stopColor="#0a1316" />
          <stop offset="1" stopColor="#0a0a0b" />
        </linearGradient>
      </defs>

      {/* Deep water, with light falling in from the surface */}
      <rect width="400" height="360" fill="url(#seal-water)" />
      <g fill={PAPER} fillOpacity="0.028">
        <path d="M70 0h46L60 360H-30z" />
        <path d="M190 0h34l-20 360h-80z" />
        <path d="M300 0h26l30 360h-70z" />
      </g>

      {/* Sonar */}
      <g fill="none" stroke={ACID} strokeWidth="1">
        {[70, 140, 210, 280, 350].map((r) => (
          <circle key={r} cx="36" cy="330" r={r} strokeOpacity="0.07" />
        ))}
        {[0, 1].map((i) => (
          <circle
            key={i}
            cx="36"
            cy="330"
            r="360"
            opacity="0"
            className="sc-ring"
            style={vars({ "--delay": `${i * -3}s`, "--dur": "6s", "--peak": "0.3" })}
          />
        ))}
      </g>
      <circle cx="36" cy="330" r="3" fill={ACID} className="sc-pulse" />

      {BUBBLES.map((b) => (
        <circle
          key={b.x}
          cx={b.x}
          cy={b.y}
          r={b.r}
          fill="none"
          stroke={PAPER}
          strokeWidth="0.8"
          opacity="0.3"
          className="sc-s-bubble"
          style={vars({ "--dur": b.dur, "--delay": b.delay })}
        />
      ))}

      {FISH.map((fish) => (
        <Fish key={fish.id} {...fish} />
      ))}
    </svg>
  );
}
