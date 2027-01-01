import { ImageResponse } from "next/og";
import { glyphs, brim, band } from "./identity";
export const alt = "Hariharan G V — Cybersecurity • Polyglot • AI Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Preview() {
  return new ImageResponse(
    (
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
          <path
            d="M10 62 C133 62 103 -9 175 18 S213 75 175 62 S228 0 328 39 L382 48 M566 50 C666 2 749 80 844 43 S884 13 889 42 S932 35 966 39"
            stroke="#555"
            strokeWidth="3"
            strokeDasharray="9 10"
            fill="none"
            strokeLinecap="round"
          />
          <g
            fill="#fff"
            stroke="#141414"
            strokeWidth="3.5"
            strokeLinejoin="round"
          >
            <path d="M958 20L1062 9L1001 81L992 50L966 62L976 41Z" />
            <path d="M976 41L1062 9L992 50L966 62Z" fill="#e6e3db" />
          </g>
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
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 19,
            fontSize: 32,
            letterSpacing: 1,
          }}
        >
          <span>Cybersecurity • Polyglot • AI Builder</span>
          <svg
            viewBox="0 0 180 34"
            width="180"
            height="34"
            fill="none"
            stroke="#121212"
            strokeWidth="3.5"
            strokeLinecap="round"
          >
            <path d="M3 26Q65 6 152 14L107 25Q145 19 177 24" />
          </svg>
        </div>
      </div>
    ),
    size,
  );
}
