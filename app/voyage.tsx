import { useEffect, useRef } from "react";
import { Hat } from "./art";
import { clamp } from "./scroll";

const chapterIds = [
  "work",
  "research",
  "skills",
  "hackathons",
  "about",
  "experience",
  "hobbies",
  "contact",
];
const spiral =
  "M245 45c17 -22 36 12 9 18c-29 6 -41 -35 0 -43c54 -9 56 67 -9 63c-77 -4 -60 -84 18 -76";
const trail = "M17 63C113 -52 124 132 242 39C304 -15 367 103 479 31";
const ink =
  "M211 15L292 19L287 75L208 72ZM222 26H279M225 33H274M230 65H267M237 42L262 57M262 42L237 57";
function Seam({ i }: { i: number }) {
  const scenes = [
    <g key="ribbon">
      <path
        className="ribbon-arc"
        strokeWidth="11"
        d="M34 75C132 75 165 9 250 9S365 75 466 75"
      />
      <path
        className="drawn"
        pathLength="1"
        d="M55 76Q250 -28 445 76"
        strokeDasharray="4 10"
      />
      <g className="wheel-ticks">
        {Array.from({ length: 15 }, (_, n) => (
          <path
            key={n}
            d={
              "M" +
              (68 + n * 26) +
              " " +
              (79 - Math.sin((n * Math.PI) / 14) * 55) +
              "v7"
            }
          />
        ))}
      </g>
    </g>,
    <g key="flip">
      <path d={trail} opacity=".24" strokeDasharray="3 9" />
      <g className="fold-out">
        <rect
          x="186"
          y="13"
          width="128"
          height="66"
          fill="var(--paper)"
          rx="4"
        />
        <path d="M188 28H313M202 20h6M221 20h6M226 63l16-16 11 11 13-16 16 21z" />
      </g>
      <g className="fold-in">
        <path fill="#efd09a" stroke="#5f462a" d={ink} />
      </g>
    </g>,
    <g key="ink">
      <path className="scatter" fill="#efd09a" stroke="#5f462a" d={ink} />
      <g className="dots">
        {Array.from({ length: 25 }, (_, j) => (
          <circle
            key={j}
            cx={250 + Math.cos(j * 1.1) * j * 9}
            cy={45 + Math.sin(j * 1.1) * 34}
            r={2 + (j % 4)}
            fill="currentColor"
            stroke="none"
          />
        ))}
      </g>
      <path className="drawn" pathLength="1" d={spiral} />
    </g>,
    <g key="map">
      <path className="undraw" pathLength="1" d={spiral} />
      <path d={trail} className="drawn" pathLength="1" />
      <path d="M475 33l-3-27 20 6-18 7" className="fold-in" fill="#f2be64" />
    </g>,
    <g key="doodle">
      <path
        className="drawn"
        pathLength="1"
        d="M10 38C103 -30 108 96 198 54C245 33 300 49 294 57C282 72 207 66 213 50Q216 26 233 42C234 -2 280 8 276 41Q255 56 231 41M233 34Q250 47 275 34M284 48C344 10 363 88 486 43"
      />
      <path className="fold-in" d="M309 19h19m-10-10v20m22 4h10m-5-5v10" />
    </g>,
    <g key="rails">
      <path className="lines" d="M10 31H490M10 58H490" strokeWidth="4" />
      <path
        className="ties"
        strokeWidth="39"
        d="M10 45H490"
        opacity=".35"
        strokeDasharray="6 18"
      />
      <path
        className="undraw"
        d="M10 8H490M10 80H490"
        pathLength="1"
        opacity=".4"
      />
    </g>,
    <g key="train">
      <g className="reveal-hobbies">
        <path d="M158 68H202M162 61H198L189 32H171ZM180 32V9M170 18H190M230 65l29-26M284 11l14 5-4 13-8-6ZM315 24H357V63H315ZM329 34l16 10-16 10Z" />
        <ellipse
          rx="14"
          ry="20"
          cx="267"
          cy="30"
          transform="rotate(45 267 30)"
        />
      </g>
      <g className="run-by">
        <path
          d="M-187 22H-40Q-11 22 24 50Q47 69 7 69H-187Z"
          fill="var(--paper)"
        />
        <path d="M-187 56H29M-35 31H-22L-2 46H-20Z" fill="#94bcc9" />
        <path strokeWidth="11" strokeDasharray="12 13" d="M-171 39H-44" />
      </g>
    </g>,
    <g key="flight">
      <path
        className="drawn air-route"
        pathLength="1"
        d="M9 70C180 -32 155 102 238 71S215 -7 220 40S355 73 459 26"
      />
      <g className="glider">
        <path
          fill="var(--paper)"
          d="M-32 -8L30 -19L-8 24L-13 8L-23 14L-21 1Z"
        />
        <path d="M-21 1L30 -19L-13 8L-23 14" />
      </g>
    </g>,
  ];
  return (
    <svg
      className={"seam seam-" + i}
      viewBox="0 0 500 90"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {scenes[i]}
    </svg>
  );
}
function skip() {
  document.documentElement.classList.remove("opening");
}
export function Voyage() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion:reduce)"),
      html = document.documentElement;
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    const budget =
      (nav.deviceMemory || 8) <= 3 ||
      nav.hardwareConcurrency <= 4 ||
      nav.connection?.saveData === true;
    html.classList.toggle("lightweight", budget);
    const links = chapterIds.map((id, i) => ({
      node: root.current!.children[i] as SVGSVGElement,
      section: document.getElementById(id)!,
      y: 0,
      last: -1,
    }));
    let frame = 0;
    function draw() {
      frame = 0;
      if (motion.matches) return;
      const y = scrollY,
        h = innerHeight;
      for (const link of links) {
        const progress = clamp((y + h - link.y) / h);
        if (link.last === progress) continue;
        link.last = progress;
        link.node.style.setProperty("--phase", String(-progress) + "s");
      }
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function resize() {
      for (const link of links)
        link.y = link.section.getBoundingClientRect().top + scrollY;
      for (const link of links) link.node.style.top = link.y + "px";
      queue();
    }
    function buzz(e: PointerEvent) {
      if (
        e.pointerType === "touch" &&
        !motion.matches &&
        navigator.vibrate &&
        (e.target as Element).closest(
          ".poster,.planet button,.hobbies button,.board button,.shot,.collection",
        )
      )
        navigator.vibrate(8);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(document.body);
    resize();
    window.addEventListener("scroll", queue, { passive: true });
    document.addEventListener("pointerup", buzz, { passive: true });
    motion.addEventListener("change", queue);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      motion.removeEventListener("change", queue);
      document.removeEventListener("pointerup", buzz);
    };
  }, []);
  return (
    <>
      <div className="overture">
        <Hat />
        <button onClick={skip}>Skip intro</button>
      </div>
      <div ref={root} className="seams" aria-hidden="true">
        {chapterIds.map((id, i) => (
          <Seam i={i} key={id} />
        ))}
      </div>
    </>
  );
}
