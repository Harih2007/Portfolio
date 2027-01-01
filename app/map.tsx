// Coordinates stay in the measured path's user space so the walker never stretches.
export function Walker() {
  return (
    <g
      className="walker"
      strokeWidth="2.2"
      stroke="var(--ink)"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g className="stride">
        <path d="M-3 -11L-7 -1H-11" className="boot" />
        <path d="M3 -11L8 -1H12" className="boot back" />
        <g className="bob">
          <path fill="#9ebab6" d="M-8 -27Q-15 -28 -13 -14L-7 -15" />
          <path d="M-6 -28L-9 -10H8L6 -27Z" fill="#db6a49" />
          <path d="M-4 -24L3 -17L9 -20" fill="none" />
          <path d="M-9 -38Q-14 -21 5 -24Q14 -25 11 -37Z" fill="#ffdfbd" />
          <path
            d="M-11 -38Q-12 -31 -8 -27L-5 -32L-3 -30L0 -38Z"
            fill="var(--ink)"
          />
          <circle
            className="pal-eye"
            cx="7"
            cy="-32"
            r="1.1"
            fill="#291b12"
            stroke="none"
          />
          <path
            d="M4 -28q2 2 4 0"
            stroke="#291b12"
            strokeWidth="1.1"
            fill="none"
          />
          <ellipse
            cx="2"
            cy="-30"
            rx="2.1"
            ry="1.2"
            fill="#e98664"
            stroke="none"
          />
          <path
            fill="#f4c35d"
            d="M-10 -40Q-9 -51 1 -50Q10 -50 11 -39C22 -38 23 -34 0 -35S-24 -39 -10 -40Z"
          />
          <path d="M-9 -41L10 -40" stroke="#b35335" />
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
