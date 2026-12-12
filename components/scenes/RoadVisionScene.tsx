import { ACID, ALERT, BOARD, PANEL, PAPER, vars } from "./shared";

// Vanishing point of the road.
const VP = { x: 200, y: 118 };

interface CarSpec {
  x: number;
  y: number;
  scale: number;
  delay: number;
  verdict: "VALID ✓" | "TAMPERED ✗";
}

// Far → near. The scan reaches each car in turn.
const CARS: CarSpec[] = [
  { x: 200, y: 176, scale: 0.3, delay: 0.6, verdict: "VALID ✓" },
  { x: 268, y: 236, scale: 0.62, delay: 3.2, verdict: "TAMPERED ✗" },
  { x: 95, y: 300, scale: 0.95, delay: 1.8, verdict: "VALID ✓" },
];

// Lane markers that rush from the vanishing point toward the viewer.
const LANES = [
  { end: { x: 130, y: 360 }, dir: { x: -70, y: 242 } },
  { end: { x: 270, y: 360 }, dir: { x: 70, y: 242 } },
];

function Car({ x, y, scale, delay, verdict }: CarSpec) {
  const bad = verdict.startsWith("TAMPERED");
  const tone = bad ? ALERT : ACID;
  const tagWidth = bad ? 78 : 60;
  const tagY = y - 55 * scale - 15;

  return (
    <>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <g fill={PANEL} stroke={PAPER} strokeOpacity="0.75" strokeWidth="1.3" strokeLinejoin="round">
          <path d="M-34-30l10-24h48l10 24z" vectorEffect="non-scaling-stroke" />
          <rect x="-44" y="-30" width="88" height="30" rx="6" vectorEffect="non-scaling-stroke" />
          <path
            d="M-27-33l7-16h40l7 16z"
            fill={PAPER}
            fillOpacity="0.07"
            strokeOpacity="0.3"
            vectorEffect="non-scaling-stroke"
          />
        </g>
        <rect x="-40" y="0" width="14" height="5" rx="1" fill={PAPER} fillOpacity="0.25" />
        <rect x="26" y="0" width="14" height="5" rx="1" fill={PAPER} fillOpacity="0.25" />
        <g fill={PAPER} className="sc-pulse" style={vars({ "--dur": "3.2s", "--delay": `${-delay}s` })}>
          <rect x="-40" y="-24" width="13" height="5" rx="1.5" />
          <rect x="27" y="-24" width="13" height="5" rx="1.5" />
        </g>
        {/* Number plate */}
        <rect x="-13" y="-16" width="26" height="9" rx="1.5" fill={PAPER} fillOpacity="0.9" />
        <path d="M-9-11.5h18" stroke={PANEL} strokeWidth="2.2" strokeDasharray="3 1.6" />
        {/* Scan bracket snaps onto the plate */}
        <path
          d="M-19-15v-7h8M11-22h8v7M19-8v7h-8M-11-1h-8v-7"
          fill="none"
          stroke={tone}
          strokeWidth="1.8"
          strokeLinecap="square"
          vectorEffect="non-scaling-stroke"
          className="sc-r-lock"
          style={vars({ "--delay": `${delay}s` })}
        />
      </g>

      {/* Verdict tag flips open above the car */}
      <g transform={`translate(${x} ${tagY})`}>
        <g className="sc-r-tag" style={vars({ "--delay": `${delay + 0.35}s` })}>
          <rect
            x={-tagWidth / 2}
            y="-8"
            width={tagWidth}
            height="16"
            rx="2"
            fill={PANEL}
            stroke={tone}
            strokeWidth="1"
          />
          <text x="0" y="3" textAnchor="middle" fontSize="8" fill={tone}>
            {verdict}
          </text>
        </g>
      </g>
    </>
  );
}

export default function RoadVisionScene() {
  return (
    <svg {...BOARD} aria-hidden="true">
      <defs>
        <radialGradient id="rv-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={ACID} stopOpacity="0.2" />
          <stop offset="1" stopColor={ACID} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rv-road" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={PANEL} stopOpacity="0.6" />
          <stop offset="1" stopColor={PANEL} />
        </linearGradient>
      </defs>

      {/* Night skyline on the horizon */}
      <ellipse cx={VP.x} cy={VP.y} rx="170" ry="46" fill="url(#rv-glow)" />
      <path
        d="M16 118V98h18v20M46 118V82h14v36M70 118V100h24v18M104 118V90h12v28M124 118V104h20v14M252 118V102h18v16M280 118V86h14v32M304 118V96h22v22M336 118V78h12v40M358 118V100h24v18"
        fill="none"
        stroke={PAPER}
        strokeOpacity="0.2"
        strokeWidth="1"
      />
      <g fill={PAPER} fillOpacity="0.4">
        <circle cx="62" cy="40" r="0.9" />
        <circle cx="148" cy="62" r="0.7" />
        <circle cx="236" cy="34" r="0.9" />
        <circle cx="318" cy="56" r="0.7" />
        <circle cx="366" cy="30" r="0.8" />
      </g>

      {/* Road, converging on the vanishing point */}
      <path d="M200 118L-10 360h420z" fill="url(#rv-road)" />
      <path d="M0 118h400" stroke={PAPER} strokeOpacity="0.22" strokeWidth="1" />
      <path d="M200 118L-10 360M200 118l210 242" fill="none" stroke={PAPER} strokeOpacity="0.34" strokeWidth="1.4" />
      <path
        d="M200 118L130 360M200 118l70 242"
        fill="none"
        stroke={PAPER}
        strokeOpacity="0.12"
        strokeWidth="1.2"
        strokeDasharray="9 15"
      />
      {LANES.flatMap((lane, l) =>
        [0, 1, 2].map((i) => (
          <path
            key={`${l}-${i}`}
            d={`M${lane.end.x - lane.dir.x * 0.14} ${lane.end.y - lane.dir.y * 0.14}L${lane.end.x} ${lane.end.y}`}
            stroke={ACID}
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.9"
            className="sc-r-dash"
            style={{
              transformOrigin: `${lane.end.x}px ${lane.end.y}px`,
              ...vars({
                "--tx": `${(-lane.dir.x * 0.96).toFixed(1)}px`,
                "--ty": `${(-lane.dir.y * 0.96).toFixed(1)}px`,
                "--delay": `${i * -0.8}s`,
              }),
            }}
          />
        )),
      )}

      {CARS.map((car) => (
        <Car key={car.delay} {...car} />
      ))}

      <circle cx="32" cy="313" r="2.6" fill={ACID} className="sc-pulse" />
      <text x="41" y="316" fontSize="7.5" fill={PAPER} fillOpacity="0.5">
        PLATE CHECK · RTO FORMAT
      </text>
    </svg>
  );
}
