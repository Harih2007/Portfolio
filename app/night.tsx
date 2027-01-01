import { memo } from "react";

// One stationary field of pinpricks. The foreground stars live in the
// skill buttons themselves, so there's no crossfade to a second carousel.
const stars = Array.from({ length: 154 }, (_, i) => {
  const x = (i * 197 + 47) % 1200,
    y = (i * i * 43 + 29 * i + 31) % 738;
  return "M" + x + " " + y + "h.1";
});
export const Night = memo(function Night() {
  return (
    <div className="night-crossing" aria-hidden="true">
      <svg
        className="star-sheet"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="#fff5db"
        strokeLinecap="round"
      >
        <path d={stars.join("")} strokeWidth="2.2" opacity=".58" />
        <path
          d={stars.filter((_, i) => i % 6 === 0).join("")}
          strokeWidth="4"
        />
        {[
          [147, 108],
          [278, 579],
          [458, 217],
          [731, 643],
          [1034, 470],
          [962, 107],
          [542, 565],
          [801, 301],
          [364, 407],
          [572, 95],
        ].map(([x, y], i) => (
          <path
            key={i}
            fill="#fff5db"
            transform={
              "translate(" + x + " " + y + ") scale(" + (i % 2 ? 0.64 : 1) + ")"
            }
            d="M0 -11Q1 0 9 0Q1 1 0 11Q-1 0 -9 0Q-2 -1 0 -11Z"
          />
        ))}
        <g strokeWidth="1" strokeDasharray="3 6" opacity=".56">
          <path d="M147 108L310 143L364 407L458 217L572 95L731 183L801 301L962 107L1080 198M278 579L364 407L542 565L731 643L1034 470L801 301" />
        </g>
      </svg>
      <svg
        className="sky-moon"
        viewBox="0 0 112 112"
        fill="none"
        stroke="#fff4d5"
        strokeLinecap="round"
      >
        <path
          fill="#fff4d5"
          d="M73 16C32 -1 -9 62 38 91Q74 112 98 68C57 96 30 36 73 16Z"
        />
        <path
          d="M44 16Q7 34 21 74M36 92Q61 110 86 88M77 37Q78 46 85 47Q77 48 77 57Q76 48 69 47Q76 45 77 37ZM100 26v8m-4 -4h8"
          strokeWidth="1.4"
        />
      </svg>
      <svg
        className="night-peaks"
        viewBox="0 0 1400 250"
        preserveAspectRatio="none"
        strokeWidth="1.8"
        strokeLinejoin="round"
      >
        <path
          fill="#46576b"
          stroke="#76899a"
          d="M-1 36L106 90L186 57L281 121L413 94L466 131L652 52L749 110L840 74L1060 124L1207 27L1333 81L1404 23V260H-1Z"
        />
        <path
          stroke="#223145"
          fill="#27374c"
          d="M-3 91L178 138L290 75L430 128L584 157L712 110L965 171L1116 90L1188 121L1301 64L1406 90V260H-4Z"
        />
        <path
          stroke="#192539"
          fill="#172032"
          d="M-3 120Q145 212 297 158T602 195Q789 225 918 186T1168 153L1406 105V253H-2Z"
        />
        <path
          stroke="#aab7c3"
          opacity=".6"
          fill="none"
          d="M575 90L652 52L626 89L655 69L685 87L670 66L730 102M1140 74L1207 27L1187 60L1211 42L1230 60L1222 36L1290 64"
        />
        {Array.from({ length: 34 }, (_, i) => {
          const x = (i * 47) % 480;
          return (
            <path
              key={i}
              fill="#141e2d"
              transform={
                "translate(" +
                (i % 2 ? x : 1400 - x) +
                " " +
                (146 + x * 0.2) +
                ") scale(" +
                (0.55 + ((i * 17) % 11) / 11) +
                ")"
              }
              d="M0 -88L-15 -50H-8L-22 -26H-13L-28 4H26L14 -26H21L7 -51H15Z"
            />
          );
        })}
        <path
          fill="#141e2d"
          d="M-5 133L466 227L762 241L1018 203L1410 131V258H-4Z"
        />
      </svg>
    </div>
  );
});
