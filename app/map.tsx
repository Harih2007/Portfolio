// All poses share a foot pivot at (0,0), including the small train passenger.
export function Walker({ props = false }: { props?: boolean }) {
  return (
    <g
      className="walker"
      fill="none"
      strokeWidth="1.8"
      stroke="#241f1d"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g className="stride">
        <g className="boot back">
          <path d="M-4 -14L-8 -4" strokeWidth="4" />
          <path fill="#674737" d="M-11 -5L-5 -4Q-1 -5 0 -1Q-4 0 -12 -1Z" />
          <path d="M-11 -1H-2" stroke="#fff2d9" strokeWidth="1" />
        </g>
        <g className="boot">
          <path d="M3 -13L6 -4" strokeWidth="4" />
          <path d="M3 -5H8Q14 -6 14 -1H3Z" fill="#94664b" />
          <path d="M4 -1H13" stroke="#fff2d9" strokeWidth="1" />
        </g>
        <g className="bob">
          <path
            d="M-7 -26L-11 -27Q-16 -28 -16 -22L-15 -13Q-15 -11 -11 -11L-6 -12Z"
            fill="#729c99"
          />
          <path d="M-15 -23H-8M-12 -23v3" strokeWidth="1.2" />
          <path d="M-12 -26Q-12 -30 -7 -27" />
          <path d="M-7 -28L-10 -12Q-2 -9 9 -13L5 -28Z" fill="#d95e36" />
          <path
            d="M-5 -25L6 -14M-8 -15L6 -16"
            stroke="#81381f"
            strokeWidth="1.2"
          />
          <path d="M-5 -23Q-10 -23 -10 -16L-6 -15L-3 -20" fill="#f37b48" />
          <circle cx="-8" cy="-15" r="2.3" fill="#ffdfbd" />
          <path d="M-5 -26L-8 -24L-3 -20L1 -25Z" fill="#f5c958" />
          <path
            className="kerchief"
            d="M-6 -25Q-14 -30 -22 -26L-18 -24L-21 -21Q-14 -20 -6 -25Z"
            fill="#d55535"
          />
          <g className="look">
            <path
              d="M-11 -39Q-13 -25 -1 -24Q12 -22 12 -33L11 -39Z"
              fill="#ffddaf"
            />
            <path
              d="M-13 -38Q-13 -30 -9 -27L-8 -30L-5 -28L-3 -35L0 -33L2 -37L6 -34L9 -38Z"
              fill="#352c29"
            />
            <path
              d="M-6 -32Q-11 -35 -9 -30Q-8 -28 -5 -29"
              fill="#ffddaf"
              strokeWidth="1.2"
            />
            <path
              className="pal-eye"
              d="M4 -33v1.8M10 -33v1.5"
              strokeWidth="2.1"
            />
            <path d="M5 -28Q7 -26 9 -28" strokeWidth="1.2" />
            <ellipse
              cx=".5"
              cy="-29.7"
              rx="2.4"
              ry="1.3"
              fill="#e98664"
              stroke="none"
            />
            <g className="woven">
              <path
                fill="#f0bd53"
                d="M-12 -41Q-11 -52 0 -52Q10 -53 12 -41Q23 -40 21 -37Q19 -35 2 -36Q-20 -35 -20 -39Q-20 -41 -12 -41Z"
              />
              <path
                fill="#c04a2a"
                d="M-12 -44Q0 -43 11 -45L12 -41Q1 -39 -12 -41Z"
                strokeWidth="1.2"
              />
              <path
                d="M-8 -46l3 -4m1 4 3 -5M2 -46l2 -4M7 -47l1 -1M-15 -39l2 1m4 -1 1 1M8 -38l3 -1m3 1 2 -1"
                stroke="#815223"
                strokeWidth=".9"
              />
              <path
                d="M-5 -49Q-2 -51 1 -50"
                stroke="#fff2b5"
                strokeWidth="1.6"
              />
            </g>
          </g>
          <g className="near-arm">
            <path d="M5 -22L9 -18L14 -22" strokeWidth="5" />
            <path d="M5 -22L9 -18L14 -22" stroke="#e47744" strokeWidth="2.3" />
            <circle cx="14" cy="-22" r="2.1" fill="#ffdfbd" />
            {props && (
              <>
                <g className="prop pal-lens">
                  <path d="M15 -23L21 -30" strokeWidth="3" />
                  <circle
                    cx="27"
                    cy="-37"
                    r="10"
                    fill="#c0e4ec"
                    fillOpacity=".82"
                  />
                  <path
                    d="M21 -37Q22 -42 27 -43"
                    stroke="white"
                    strokeWidth="2.2"
                  />
                </g>
                <g className="prop fieldbook">
                  <path
                    d="M10 -24L17 -31L21 -26L31 -27L27 -15L18 -13L12 -17Z"
                    fill="#fff6e3"
                  />
                  <path
                    d="M21 -26L18 -13M23 -23L28 -24M22 -20L26 -21"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M13 -23L16 -26L17 -22Z"
                    fill="#d45933"
                    stroke="none"
                  />
                </g>
                <g className="prop pencil">
                  <path d="M9 -12L18 -36L23 -34L13 -11L9 -8Z" fill="#efbd51" />
                  <path d="M17 -33L21 -31M10 -13L13 -11" />
                </g>
                <g className="prop racket">
                  <path d="M14 -22L23 -32" />
                  <ellipse
                    cx="28"
                    cy="-39"
                    rx="7"
                    ry="10"
                    transform="rotate(32 28 -39)"
                    fill="#fff7e9"
                  />
                  <path
                    d="M24 -35L31 -46M27 -33L34 -43M22 -40L31 -34M25 -44L34 -38"
                    strokeWidth=".85"
                  />
                  <path
                    className="bird"
                    d="M36 -51L33 -60L42 -56L39 -50Z"
                    fill="#f6c95c"
                  />
                </g>
                <g className="prop knight" fill="#f0b763">
                  <path d="M14 -22H30L27 -26Q32 -36 20 -40L21 -36L15 -30L19 -28L23 -31L18 -26Z" />
                  <path d="M22 -34h.1M19 -26H27" />
                </g>
                <g className="prop film">
                  <path
                    d="M13 -29H31V-17H13ZM13 -29L29 -36L28 -39L12 -32Z"
                    fill="#fff6e5"
                  />
                  <path d="M14 -26H30M17 -35l3 2M22 -37l3 2M17 -22h8" />
                </g>
                <g className="prop wand">
                  <path d="M15 -22L25 -35" />
                  <path
                    d="M27 -48Q28 -39 38 -38Q28 -36 27 -26Q25 -36 17 -38Q25 -39 27 -48Z"
                    fill="#ffcf66"
                  />
                </g>
                <g className="prop mail">
                  <path d="M11 -25L30 -32L35 -18L16 -12Z" fill="#fff6de" />
                  <path d="M12 -24L25 -20L30 -31" strokeWidth="1.15" />
                  <circle
                    cx="24"
                    cy="-21"
                    r="1.7"
                    fill="#c04a2a"
                    stroke="none"
                  />
                </g>
                <path
                  className="prop hello-hand"
                  d="M12 -23L11 -27M14 -23V-28M16 -23L18 -26"
                  strokeWidth="1.5"
                />
              </>
            )}
          </g>
        </g>
      </g>
    </g>
  );
}

const drawings = [
  <g key="college">
    <path d="M12 37L56 12L102 37ZM18 38H96V45H18ZM16 76H98V82H16ZM22 45V76M31 45V76M46 45V76M55 45V76M69 45V76M78 45V76M92 45V76" />
    <circle cx="56" cy="28" r="5" fill="#efbe68" />
  </g>,
  <g key="spark">
    <path d="M41 62C40 53 23 50 26 32C30 2 79 2 82 32C85 50 68 53 67 62ZM42 69H66M46 75H62M51 81H58M12 35H4M92 35H102M22 12L15 5M85 13L93 5" />
    <path d="M49 62L44 39L54 45L64 39L59 62" fill="#efbe68" />
  </g>,
  <g key="plate">
    <path d="M14 53L23 27Q25 22 31 22H80Q86 22 88 27L96 53V72H14ZM16 51H94M20 72V78H30V72M80 72V78H90V72M21 58H32M78 58H89M9 33H17M94 33H102" />
    <path d="M39 57H71V67H39Z" fill="#f3cd76" />
    <path d="M9 17V9H26M83 9H101V17M5 69V84H15M106 69V84H96" stroke="#639581" />
  </g>,
  <g key="tree">
    <path
      d="M50 79Q48 46 25 26M50 62Q60 39 83 22M48 70C6 64 13 35 6 23Q46 26 48 70ZM53 45C42 13 73 17 98 5Q96 47 53 45Z"
      fill="#98bfa2"
    />
    <path d="M32 81Q49 75 79 81M17 85H86" />
  </g>,
  <g key="trophy">
    <path
      d="M31 23H11Q9 49 43 50M78 23H98Q100 49 68 50M49 57V69L33 75V81H76V75L60 69V57"
      fill="var(--paper)"
    />
    <path d="M29 13H81Q79 56 55 59Q31 56 29 13Z" fill="#ebba5b" />
    <path
      d="M55 22L59 30L68 31L61 37L63 45L55 41L47 45L49 37L42 31L51 30Z"
      fill="var(--paper)"
    />
    <path d="M8 11L16 16M97 12L103 6M55 6V1" />
  </g>,
];
export function Landmark({ i }: { i: number }) {
  return (
    <svg
      className="landmark"
      viewBox="0 0 110 90"
      aria-hidden="true"
      stroke="currentColor"
      fill="none"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {drawings[i]}
    </svg>
  );
}
export function MapClouds() {
  return (
    <g className="clouds" stroke="var(--gray)" strokeWidth="1.2" opacity=".48">
      <path d="M-39 0Q-33 -11 -23 -8Q-9 -30 10 -9Q22 -16 33 -5Q40 -5 44 0ZM-42 6H3M11 6H36" />
      <path d="M-16 -30Q-7 -29 -5 -24Q-2 -31 6 -30M13 -42Q20 -42 21 -37Q26 -44 32 -42" />
    </g>
  );
}
