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
              className="hair"
              fill="#352c29"
              d="M-11 -34Q-16 -42 -9 -44L-12 -48L-4 -46L-1 -51L3 -47Q13 -48 13 -38L16 -36L9 -33Z"
            />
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
            <path
              className="rest-smile"
              d="M5 -28Q7 -26 9 -28"
              strokeWidth="1.2"
            />
            {props && (
              <g className="pal-grin" strokeWidth="1.45">
                <path d="M2 -31Q4 -35 6 -31M8 -31Q10 -35 12 -31" />
                <path d="M4 -28Q7 -24 10 -28Z" fill="#bc5335" />
              </g>
            )}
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
function Pine({ x, y, k }: { x: number; y: number; k: number }) {
  return (
    <g
      transform={"translate(" + x + " " + y + ") scale(" + k + ")"}
      strokeWidth="1.7"
    >
      <path d="M0 0v-33" strokeWidth="3" />
      <path
        d="M0 -78L-13 -50L-7 -51L-19 -29L-12 -30L-23 -11Q0 -6 22 -11L12 -30L18 -29L7 -50L13 -49Z"
        fill="#8eafa1"
      />
      <path d="M0 -54V-11M-6 -34L0 -29L8 -36M-12 -21L0 -16L12 -24" />
    </g>
  );
}
const scenes = [
  <g key="college">
    <path d="M-42 81V38H147V81Z" fill="var(--paper)" />
    <path d="M-48 38L-34 21H132L153 38Z" fill="#daa584" />
    <path d="M-38 80V42H144V80M-43 63H148M-31 25V3L-8 10L-31 14M116 21V-2L138 4L116 10" />
    {[-30, -12, 112, 130].map((x) => (
      <path
        key={x}
        transform={"translate(" + x + " 0)"}
        fill="#94acbc"
        d="M0 59V51Q5 43 10 51V59ZM0 79V71Q5 63 10 71V79Z"
      />
    ))}
    <path d="M12 37L56 12L102 37V82H12Z" fill="var(--paper)" stroke="none" />
    <path d="M-16 87H129M-23 91H110M-20 96H67" />
  </g>,
  <g key="nxt">
    <path
      d="M-33 76V37H14V78M93 81V29H138V77M-26 46H4V66H-26ZM101 38H130V66H101Z"
      fill="var(--paper)"
    />
    <path
      d="M-42 81H35L41 74H67L74 81H152L145 87H-36ZM-10 49L-17 55L-10 61M-3 61L3 55L-3 49"
      fill="#93bbca"
    />
    <path
      d="M109 48H124M109 55H117M-25 27V15H-6M112 18V3H129M18 63H-3M94 63H79"
      strokeDasharray="3 4"
    />
    <path d="M-5 -4L-2 3L4 6L-3 8L-6 15L-9 8L-15 5L-9 3Z" fill="#ffcf71" />
  </g>,
  <g key="road">
    <path d="M-41 90L23 35H87L158 90Z" fill="var(--soft)" />
    <path d="M-26 89L28 35M143 89L85 35M-37 33H9M102 33H152" />
    <path
      d="M-9 85L3 74M114 74L129 85M-39 50H-16M121 48H149"
      strokeDasharray="7 7"
    />
    <path d="M124 63V-4H100M127 63V-1H106" />
    <path d="M88 -8H112V2H88ZM85 -6H88V0H82Z" fill="#8aaeba" />
    <path
      d="M14 53L23 27Q25 22 31 22H80Q86 22 88 27L96 53V72H14Z"
      stroke="none"
      fill="var(--paper)"
    />
    <path stroke="none" fill="#9db7c7" d="M23 46L30 27H80L88 46Z" />
  </g>,
  <g key="garden">
    <path d="M-50 81Q-24 55 2 68T53 73T112 66T160 81" fill="#bad0a0" />
    <path d="M-26 80L-12 66M-13 82L-1 71M-2 82L7 76M98 79L111 70M114 81L125 71M124 82L133 75" />
    <g transform="translate(124 21) rotate(23)" fill="var(--paper)">
      <path d="M-12 11H12V-11H-12ZM-13 6H-32V-6H-13ZM13 6H32V-6H13ZM-23 6V-6M23 6V-6M-4 12Q0 24 4 12M-6 -11L0 -20L6 -11" />
      <path d="M-8 24Q0 31 8 24M-12 29Q0 39 12 29" />
    </g>
  </g>,
  <g key="victory">
    <path d="M-39 85V42H13V83M94 83V31H146V85" fill="var(--paper)" />
    <path
      d="M-42 42L-23 23H-6L16 42ZM90 31L106 11H132L150 31Z"
      fill="#d3916c"
    />
    <path d="M-29 54H1M-29 62H1M-29 71H1M103 44H137M103 54H137M103 64H137M103 74H137" />
    <path d="M-42 -10Q13 10 57 -6T153 -9" fill="none" />
    {[-30, -12, 14, 72, 95, 116, 139].map((x, i) => (
      <path
        key={x}
        d="M0 0L6 11L11 0Z"
        fill={i % 2 ? "#eaba55" : "#d78565"}
        transform={
          "translate(" + x + " " + [-6, -2, 0, -12, -14, -13, -10][i] + ")"
        }
      />
    ))}
  </g>,
];
export function Landmark({ i }: { i: number }) {
  return (
    <svg
      className="landmark"
      viewBox="-79 -45 268 163"
      aria-hidden="true"
      stroke="currentColor"
      fill="none"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g className="horizon" opacity=".48" strokeWidth="1.4">
        <path d="M-69 49L-24 12L-7 31L16 13L53 42L99 -6L153 40L179 19M-36 22L-25 18L-20 25M85 9L98 4L115 11" />
        <path d="M-61 5h14q6 -11 15 -7q12 -20 31 -2q16 -4 20 9h18M-43 11H-2M119 -19Q128 -30 138 -24Q155 -43 164 -20H179M134 -13H158" />
      </g>
      <g className="map-birds" strokeWidth="2">
        <path d="M25 -23q7 -2 11 6q2 -8 10 -9M52 -28q6 0 9 5q4 -6 10 -6" />
      </g>
      <circle
        cx={i % 2 ? 150 : -36}
        cy="15"
        r="13"
        stroke="none"
        fill="#edbd54"
        opacity=".56"
      />
      <path
        d="M-77 83Q28 78 172 84L102 89M-47 90H-8M102 94H144M-3 100H37M49 104H86"
        strokeWidth="1.6"
      />
      {scenes[i]}
      <Pine x={-52} y={83} k={0.87} />
      <Pine x={-33} y={86} k={0.48} />
      <Pine x={159} y={84} k={0.74} />
      <g className="map-detail">{drawings[i]}</g>
      {i === 2 && (
        <path
          className="plate-sweep"
          d="M10 51H103"
          stroke="#e37a4d"
          strokeWidth="3"
        />
      )}
      {i === 4 && (
        <g className="victory" stroke="#d58535" strokeWidth="3.7">
          <path d="M-19 23l-4 -6M-7 4l7 4M25 -9l-1 9M98 -11l-6 9M132 11l7 -4M155 36l6 -3" />
        </g>
      )}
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
