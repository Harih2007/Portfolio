import { ACID, ALERT, BOARD, PANEL, PAPER } from "./shared";

interface CursorProps {
  x: number;
  y: number;
  color: string;
  name: string;
  className?: string;
}

function Cursor({ x, y, color, name, className }: CursorProps) {
  const tagWidth = name.length * 4.9 + 9;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className}>
        <path
          d="M0 0v14l4-3.5 3 6.5 2.5-1-3-6.5h5.5z"
          fill={color}
          stroke={PANEL}
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <rect x="10" y="14" width={tagWidth} height="12" rx="2" fill={color} />
        <text x="14.5" y="22.8" fontSize="7" fontWeight="600" fill={PANEL}>
          {name}
        </text>
      </g>
    </g>
  );
}

export default function FaberScene() {
  return (
    <svg {...BOARD} aria-hidden="true">
      <defs>
        <pattern id="faber-dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="0.9" fill={PAPER} fillOpacity="0.16" />
        </pattern>
      </defs>
      <rect width="400" height="360" fill={PANEL} />
      <rect width="400" height="360" fill="url(#faber-dots)" />

      {/* Tool rail */}
      <g fill="none" stroke={PAPER} strokeOpacity="0.3" strokeWidth="1.1">
        <rect x="24" y="92" width="24" height="112" rx="7" fill={PANEL} />
        <rect x="31" y="102" width="10" height="10" rx="1.5" stroke={ACID} strokeOpacity="1" />
        <circle cx="36" cy="132" r="5" />
        <path d="M31 160l10-10M31 178h10M36 173v10" />
      </g>

      {/* Something already on the board */}
      <circle cx="112" cy="262" r="27" fill="none" stroke={PAPER} strokeOpacity="0.28" strokeWidth="1.2" />
      <path d="M139 258c40-6 70-30 96-62" fill="none" stroke={PAPER} strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 4" />

      <g className="sc-f-fade">
        {/* HARI draws a frame: pending while offline, committed once synced */}
        <g className="sc-f-frame" style={{ transformOrigin: "70px 84px" }}>
          <text x="70" y="78" fontSize="7" fill={PAPER} fillOpacity="0.5">
            FRAME 1
          </text>
          <rect
            x="70"
            y="84"
            width="136"
            height="92"
            rx="3"
            fill="none"
            stroke={PAPER}
            strokeOpacity="0.6"
            strokeWidth="1.3"
            strokeDasharray="5 4"
            className="sc-f-off"
          />
          <rect
            x="70"
            y="84"
            width="136"
            height="92"
            rx="3"
            fill={ACID}
            fillOpacity="0.06"
            stroke={ACID}
            strokeWidth="1.5"
            className="sc-f-on"
          />
        </g>

        {/* USER_03 types into it */}
        <rect x="84" y="104" width="70" height="7" rx="1.5" fill={PAPER} fillOpacity="0.85" className="sc-f-bar sc-f-bar1" />
        <rect x="84" y="119" width="100" height="5" rx="1.5" fill={PAPER} fillOpacity="0.4" className="sc-f-bar sc-f-bar2" />
        <rect x="84" y="131" width="84" height="5" rx="1.5" fill={PAPER} fillOpacity="0.4" className="sc-f-bar sc-f-bar3" />

        {/* USER_02 drags a note into place */}
        <g className="sc-f-drag">
          <path d="M258 92h46l12 12v46h-58z" fill={ACID} fillOpacity="0.16" stroke={ACID} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M304 92v12h12" fill="none" stroke={ACID} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M268 116h34M268 126h24" stroke={ACID} strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
          <Cursor x={300} y={136} color={ALERT} name="USER_02" />
        </g>

        <Cursor x={170} y={138} color={PAPER} name="USER_03" className="sc-f-c3" />
        <Cursor x={206} y={176} color={ACID} name="HARI" className="sc-f-c1" />

        {/* Offline → synced */}
        <g transform="translate(24 292)">
          <circle cx="11" cy="10" r="16" fill="none" stroke={ACID} strokeWidth="1.2" className="sc-f-ripple" />
          <g className="sc-f-off">
            <rect width="74" height="20" rx="10" fill={PANEL} stroke={PAPER} strokeOpacity="0.4" strokeWidth="1" />
            <circle cx="11" cy="10" r="3" fill="none" stroke={PAPER} strokeOpacity="0.7" strokeWidth="1.2" />
            <text x="20" y="13" fontSize="7.5" fill={PAPER} fillOpacity="0.75">
              OFFLINE
            </text>
          </g>
          <g className="sc-f-on">
            <rect width="74" height="20" rx="10" fill={PANEL} stroke={ACID} strokeWidth="1" />
            <circle cx="11" cy="10" r="3" fill={ACID} />
            <text x="20" y="13" fontSize="7.5" fill={ACID}>
              SYNCED
            </text>
          </g>
        </g>
      </g>
    </svg>
  );
}
