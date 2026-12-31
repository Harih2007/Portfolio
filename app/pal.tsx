import { Walker } from "./map";
export function Pal({
  pose,
}: {
  pose: "peek" | "detective" | "serve" | "wave";
}) {
  return (
    <svg
      aria-hidden="true"
      className={"pal " + pose}
      viewBox="-25 -63 72 68"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <Walker />
      {pose === "detective" && (
        <g>
          <path d="M9 -20L16 -28" />
          <circle
            cx="21"
            cy="-35"
            r="10"
            fill="var(--paper)"
            fillOpacity=".74"
          />
          <path d="M16 -36q1-5 6-5" />
        </g>
      )}
      {pose === "wave" && (
        <g>
          <path d="M9 -20L20 -29L21 -39M18 -36L20 -29L25 -34M28 -44L31 -48M31 -39L37 -41" />
        </g>
      )}
      {pose === "serve" && (
        <>
          <g>
            <path d="M9 -20L22 -27" />
            <ellipse
              rx="7"
              ry="10"
              cx="26"
              cy="-35"
              transform="rotate(28 26 -35)"
              fill="var(--paper)"
            />
            <path
              strokeWidth="1"
              d="M22 -30L28 -42M26 -28L31 -39M20 -39L32 -33M19 -35L30 -30"
            />
          </g>
          <path className="birdie" d="M34 -46l-3 -8 8 2 -2 6Z" fill="#eebc6c" />
        </>
      )}
    </svg>
  );
}
