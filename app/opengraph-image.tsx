import { ImageResponse } from "next/og";
import { glyphs, brim, band } from "./identity";
export const alt = "Hariharan G V — Cybersecurity • Polyglot • AI Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Preview() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        color: "#111",
        background: "#fff",
        width: "100%",
        height: "100%",
        padding: "46px 64px",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 26,
          letterSpacing: 2,
        }}
      >
        <span>HARIHARAN G V</span>
        <span style={{ color: "#666" }}>PORTFOLIO</span>
      </div>
      <svg width="1072" height="393" viewBox="0 0 1072 393">
        <g transform="translate(0 92)" fill="#101010">
          {glyphs.map((d) => (
            <path d={d} key={d} fillRule="evenodd" />
          ))}
        </g>
        <g
          transform="translate(350 6) scale(1.54) rotate(9 75 44)"
          stroke="#241c13"
          strokeWidth="4"
          strokeLinejoin="round"
        >
          <path fill="#f4c35d" d={brim} />
          <path fill="#c95136" d={band} />
          <path
            fill="none"
            d="M41 27l5-7m-1 11 10-14m-12 5 11 8m48-11 6 9M15 61l8-5m0 9 7-5m91 6 9-7m-103 13q41 13 90 0"
            strokeWidth="2"
          />
        </g>
      </svg>
      <div
        style={{
          display: "flex",
          borderTop: "2px solid #dedede",
          paddingTop: 19,
          fontSize: 32,
          letterSpacing: 1,
        }}
      >
        Cybersecurity • Polyglot • AI Builder
      </div>
    </div>,
    size,
  );
}
