import { ImageResponse } from "next/og";

export const alt = "Hariharan G V — Cybersecurity Engineer & Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0B",
          padding: 64,
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "#8A8A93", fontSize: 24, letterSpacing: 4 }}>
            HARIHARAN G V
          </span>
          <span style={{ color: "#C6F135", fontSize: 24, letterSpacing: 4 }}>
            SRMIST &apos;28
          </span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 280,
            fontWeight: 800,
            color: "#F2F2F0",
            letterSpacing: -12,
            lineHeight: 0.9,
          }}
        >
          HAR
          <span style={{ color: "#C6F135" }}>I</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "#F2F2F0", fontSize: 28, letterSpacing: 3 }}>
            CYBERSECURITY ENGINEER &amp; BUILDER
          </span>
          <span style={{ color: "#8A8A93", fontSize: 24 }}>13.0827° N, 80.2707° E</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
