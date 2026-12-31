import { Hat, Arrow } from "./art";
export default function Lost() {
  return (
    <main className="lost">
      <small>Hariharan G V · Portfolio</small>
      <div aria-hidden="true">
        4<Hat />4
        <svg
          className="lost-route"
          viewBox="0 0 600 180"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="5 9"
        >
          <path d="M2 29C38 176 202 46 219 81S168 130 179 81S327 -3 377 80S499 132 542 76" />
          <path
            d="M549 60l21 25m-20 2l21-32"
            strokeDasharray="none"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <h1>This page is off the map.</h1>
      <a className="pill" href="/">
        Back to Hari’s portfolio <Arrow />
      </a>
    </main>
  );
}
