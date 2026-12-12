import { ACID, BOARD, PANEL, PAPER } from "./shared";

// One-point-perspective room. Both states share this skeleton so the
// before/after line reveals the same space, furnished.
const SHELL = "M130 96h160v130H130zM130 96L0 10M290 96L400 10M290 226l110 124M130 226L0 350";

function Before() {
  return (
    <svg {...BOARD} aria-hidden="true">
      <g fill="none" stroke={PAPER} strokeWidth="1">
        <path d={SHELL} strokeOpacity="0.32" />
        {/* Floor grid */}
        <path
          d="M170 226L88 350M210 226v124M250 226l82 124M108 247h204M78 275h244M40 312h320"
          strokeOpacity="0.1"
        />
        {/* Everything still to come, as dashed placeholders */}
        <g strokeOpacity="0.3" strokeDasharray="3 4">
          <rect x="176" y="118" width="68" height="48" />
          <rect x="150" y="186" width="112" height="58" />
          <path d="M300 150v96M288 150h24" />
          <ellipse cx="206" cy="282" rx="86" ry="20" />
          <path d="M40 96l52 22v66l-52 6z" />
        </g>
      </g>
    </svg>
  );
}

function After() {
  return (
    <svg {...BOARD} aria-hidden="true">
      <defs>
        <radialGradient id="vs-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={ACID} stopOpacity="0.34" />
          <stop offset="1" stopColor={ACID} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="vs-window" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={ACID} stopOpacity="0.3" />
          <stop offset="1" stopColor={ACID} stopOpacity="0.08" />
        </linearGradient>
      </defs>

      <rect width="400" height="360" fill={PANEL} />
      {/* Surfaces */}
      <path d="M130 226h160l110 124H0z" fill={ACID} fillOpacity="0.05" />
      <path d="M130 96h160v130H130z" fill={PAPER} fillOpacity="0.035" />
      <path d={SHELL} fill="none" stroke={ACID} strokeOpacity="0.55" strokeWidth="1.1" />

      {/* Window */}
      <rect x="176" y="118" width="68" height="48" fill="url(#vs-window)" stroke={ACID} strokeWidth="1.2" />
      <path d="M210 118v48M176 142h68" stroke={ACID} strokeOpacity="0.7" strokeWidth="1" />

      {/* Art on the left wall */}
      <path d="M40 96l52 22v66l-52 6z" fill={PAPER} fillOpacity="0.1" stroke={PAPER} strokeOpacity="0.7" strokeWidth="1.2" />
      <path d="M50 160l14-22 10 12 8-8v32l-32 4z" fill={ACID} fillOpacity="0.55" />

      {/* Rug */}
      <ellipse cx="206" cy="282" rx="86" ry="20" fill={ACID} fillOpacity="0.12" stroke={ACID} strokeOpacity="0.7" strokeWidth="1" />
      <ellipse cx="206" cy="282" rx="62" ry="13" fill="none" stroke={ACID} strokeOpacity="0.3" strokeWidth="1" />

      {/* Lamp */}
      <circle cx="300" cy="156" r="46" fill="url(#vs-lamp)" className="sc-pulse" />
      <path d="M300 164v82M290 246h20" stroke={PAPER} strokeOpacity="0.8" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M290 148h20l5 18h-30z" fill={ACID} />

      {/* Sofa */}
      <rect x="150" y="186" width="112" height="34" rx="9" fill={PAPER} fillOpacity="0.62" />
      <rect x="144" y="208" width="124" height="30" rx="7" fill={PAPER} fillOpacity="0.92" />
      <rect x="166" y="196" width="26" height="20" rx="4" fill={ACID} />
      <rect x="222" y="196" width="26" height="20" rx="4" fill={PANEL} fillOpacity="0.5" />
      <path d="M156 238v7M256 238v7" stroke={PAPER} strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />

      {/* Plant */}
      <path d="M98 262h20l-3 22h-14z" fill={PAPER} fillOpacity="0.85" />
      <g fill="none" stroke={ACID} strokeWidth="1.6" strokeLinecap="round">
        <path d="M108 262c0-18-4-28-14-36M108 262c0-20 4-32 13-40M108 262c-2-12-10-18-20-20M108 262c2-12 10-17 19-18" />
      </g>
    </svg>
  );
}

export default function VisionSpaceScene() {
  return (
    <>
      <div className="sc-v-layer">
        <Before />
      </div>

      {/* The furnished room, revealed to the right of the slider. The clip
          and its contents move in exact opposition, so the room stays put. */}
      <div className="sc-v-layer sc-v-clip">
        <div className="sc-v-layer sc-v-counter">
          <After />
        </div>
      </div>

      <div className="sc-v-layer sc-v-slider" aria-hidden="true">
        <div className="absolute left-0 top-0 h-full w-px bg-acid shadow-[0_0_14px_rgba(198,241,53,0.8)]" />
        <div className="absolute left-0 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-acid bg-ink font-mono text-[11px] leading-none text-acid">
          ↔
        </div>
      </div>

      <span className="mono-label absolute bottom-4 left-5 text-[10px] text-paper/50" aria-hidden="true">
        Before
      </span>
      <span className="mono-label absolute bottom-4 right-5 text-[10px] text-acid" aria-hidden="true">
        After
      </span>
    </>
  );
}
