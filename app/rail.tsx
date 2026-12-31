import { memo, useEffect, useRef } from "react";
import { Stage, clamp } from "./scroll";

const stops = [
  ["SRMIST Ramapuram", "B.Tech CSE · Cybersecurity", "Education", "Aug 2024"],
  ["Synvexis", "Frontend Intern", "Experience", "Jun 2026"],
  ["Algorand Blockchain Club", "Vice President", "Experience", ""],
  ["HighOnAI", "Operations Associate", "Experience", "Nov 2026"],
];
function Wheel({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={"translate(" + x + " " + y + ")"} strokeWidth="2.5">
      <circle r={r} fill="var(--ink)" />
      <circle r={r - 4} />
      <g className="spokes">
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            d={"M0 " + (5 - r) + " V" + (r - 5)}
            transform={"rotate(" + i * 22.5 + ")"}
          />
        ))}
        <circle r={r * 0.23} fill="var(--ink)" />
      </g>
    </g>
  );
}
function Landscape() {
  return (
    <g
      stroke="var(--muted)"
      fill="none"
      strokeWidth="1.4"
      strokeLinejoin="round"
      className="scenery"
    >
      {[246, 567, 1136, 1487].map((x, i) => (
        <g key={x} transform={"translate(" + x + " " + (i % 2 ? 48 : 76) + ")"}>
          <path
            d="M-55 0Q-51 -9 -38 -8Q-16 -32 4 -8Q19 -14 26 -7Q42 -8 55 0ZM-66 7H12M21 7H47"
            fill="var(--paper)"
          />
          <path d="M-121 9Q-112 9 -108 16Q-102 10 -96 11M-90 -14Q-80 -11 -78 -5Q-73 -10 -66 -10" />
        </g>
      ))}
      <path
        d="M-320 226L-80 120L0 170L110 64L215 156L266 132L386 218L645 95L758 160L903 45L1032 150L1106 113L1204 177L1321 70L1450 166L1620 66L1620 300H-320Z"
        fill="var(--soft)"
      />
      <path d="M63 110L92 98L99 111L119 86L151 113M594 120L633 113L644 122L652 109L675 123M832 101L885 80L873 104L910 67L944 110L944 92L982 110M1262 125L1310 96L1315 110L1333 92L1367 126" />
      <path
        clipPath="url(#mountain-mask)"
        d="M-300 247Q-70 151 113 207T522 187T895 202T1314 164T1695 197M-270 229Q-17 179 310 222T715 199T1125 200T1650 134"
        fill="var(--paper)"
      />
      {[15, 123, 622, 855, 1039, 1311, 1506].map((x, i) => (
        <g
          key={x}
          transform={
            "translate(" +
            x +
            " " +
            (i % 2 ? 216 : 199) +
            ") scale(" +
            (i % 2 ? 0.73 : 1) +
            ")"
          }
          strokeWidth="2"
        >
          <path
            d="M0 80V17L40 -10L83 17V80ZM83 17H159V80H83ZM-9 17L40 -21H120L166 17H155L116 -13H40L0 17Z"
            fill="var(--paper)"
          />
          <path
            d="M20 80V47H49V80M32 6H46V21H32ZM97 41H112V56H97ZM130 41H145V56H130ZM11 30H76M4 36H76"
            fill="var(--muted)"
          />
        </g>
      ))}
      {[
        -98, 57, 78, 240, 424, 433, 701, 899, 943, 976, 1186, 1206, 1334, 1352,
        1430,
      ].map((x, i) => (
        <path
          key={x}
          transform={
            "translate(" + x + " 300) scale(" + (0.65 + (i % 3) * 0.17) + ")"
          }
          d="M0 0V-43M-27 -17L-11 -47L-22 -44L-8 -70L-16 -66L0 -106L16 -66L8 -70L22 -44L11 -47L27 -17Z"
          fill="#82a79a"
        />
      ))}
      <rect
        className="shadow-fall"
        x="-320"
        width="1990"
        height="300"
        fill="url(#shade)"
        stroke="none"
        opacity="0"
        clipPath="url(#mountain-mask)"
      />
      <path d="M-230 295H1640M-230 291H1640" strokeDasharray="18 6 54 14" />
    </g>
  );
}
function Sky() {
  return (
    <>
      <defs>
        <linearGradient id="day" x2="0" y2="1">
          <stop stopColor="#accfe4" />
          <stop offset=".86" stopColor="#fff4d8" />
        </linearGradient>
        <linearGradient id="evening" x2="0" y2="1">
          <stop stopColor="#625f82" />
          <stop offset=".45" stopColor="#d9917b" />
          <stop offset=".85" stopColor="#ffdea3" />
        </linearGradient>
        <linearGradient id="night" x2="0" y2="1">
          <stop stopColor="#121b35" />
          <stop offset="1" stopColor="#465b7b" />
        </linearGradient>
        <linearGradient id="shade" x2="0" y2="1">
          <stop stopColor="#11223c" stopOpacity=".88" />
          <stop offset="1" stopColor="#203750" stopOpacity=".42" />
        </linearGradient>
        <radialGradient id="sunlight">
          <stop stopColor="white" />
          <stop offset="1" stopColor="#fff4d8" stopOpacity="0" />
        </radialGradient>
        <clipPath id="mountain-mask">
          <path d="M-320 226L-80 120L0 170L110 64L215 156L266 132L386 218L645 95L758 160L903 45L1032 150L1106 113L1204 177L1321 70L1450 166L1620 66L1620 300H-320Z" />
        </clipPath>
        <clipPath id="sky-mask">
          <path
            className="edge"
            d="M0 4L58 6L91 2L144 6L171 4L228 8L290 3L328 6L381 1L423 7L489 3L535 7L608 4L668 8L694 3L751 6L810 1L847 8L913 5L977 9L1005 3L1056 7L1123 3L1204 7L1241 3L1320 6V450H0Z"
          />
        </clipPath>
      </defs>
      <g fill="url(#day)" stroke="none">
        <rect y="-125" width="1320" height="425" />
        <rect
          className="dusk"
          y="-125"
          width="1320"
          height="425"
          fill="url(#evening)"
          opacity="0"
        />
        <rect
          className="midnight"
          y="-125"
          width="1320"
          height="425"
          fill="url(#night)"
          opacity="0"
        />
        <g className="sun-orbit" transform="translate(605 112)">
          <circle r="115" fill="url(#sunlight)" />
          <circle r="38" stroke="#cb873e" strokeWidth="2" fill="#ffdb7c" />
          {Array.from({ length: 16 }, (_, i) => (
            <path
              key={i}
              d="M0 49V57"
              transform={"rotate(" + i * 22.5 + ")"}
              stroke="#cb873e"
              strokeWidth="2"
            />
          ))}
        </g>
        <g className="starlight" opacity="0" fill="white">
          {Array.from({ length: 66 }, (_, i) => (
            <g
              key={i}
              transform={
                "translate(" +
                (19 + ((i * 137) % 1280)) +
                " " +
                (15 + ((i * i * 59) % 131)) +
                ")"
              }
            >
              {i % 6 === 0 ? (
                <path d="M0 -7Q0 0 6 0Q0 0 0 7Q0 0 -6 0Q0 0 0 -7Z" />
              ) : (
                <circle r={1 + (i % 3) * 0.55} />
              )}
            </g>
          ))}
        </g>
        <path
          className="moon-orbit"
          d="M4 -36A37 37 0 1 0 37 17A36 36 0 0 1 4 -36Z"
          fill="white"
          opacity="0"
        />
      </g>
    </>
  );
}
const Train = memo(function Train() {
  return (
    <svg
      className="train"
      viewBox="0 0 1320 348"
      stroke="currentColor"
      fill="var(--paper)"
      strokeWidth="3.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      role="img"
      aria-label="Steam locomotive transforming into a bullet train"
    >
      <g clipPath="url(#sky-mask)">
        <Sky />
        <Landscape />
      </g>
      <g strokeLinecap="butt">
        <path d="M0 302H1320M0 310H1320" strokeWidth="4" />
        <path
          className="sleepers"
          d="M0 321H1320"
          strokeWidth="14"
          strokeDasharray="20 16"
        />
        <path d="M0 329H1320" strokeWidth="2" />
      </g>
      <g className="carriage">
        <g className="running-gear">
          <path fill="currentColor" d="M17 252H613L633 285H11Z" />
        </g>
        {[46, 89, 401, 575, 615].map((x) => (
          <g
            key={x}
            className="bogie"
            data-x={x}
            transform={"translate(" + x + " 300)"}
          >
            <Wheel x={0} y={-18} r={17} />
          </g>
        ))}
        <g className="fittings">
          <path
            d="M10 171L24 156L46 158L60 140L73 145L97 137L134 152L158 145L192 172"
            fill="var(--ink)"
          />
          <path d="M331 160V141Q333 113 357 113Q381 113 383 141V160M400 160V137C400 112 444 112 444 137V160" />
          <path d="M324 151H389M395 151H452M334 132H379M405 132H440" />
          <path
            fill="currentColor"
            d="M506 160L516 141L509 99L499 85V69H565V85L555 99L548 141L558 160Z"
          />
          <path
            d="M502 79H562M516 96H548M519 137H545"
            stroke="var(--paper)"
            strokeWidth="3"
          />
          <path d="M572 185V140H603L612 149V176H597V185Z" />
          <path
            d="M601 144V176M476 151V119M462 120H490M465 121L460 134H493L486 121"
            strokeWidth="3"
          />
          <g className="smoke" fill="none" strokeWidth="2.6">
            <path d="M546 55Q565 27 522 27Q511 13 488 22Q467 3 440 23Q415 10 393 26Q363 9 324 29" />
            <path d="M515 56Q502 43 481 46Q450 37 425 47Q396 37 376 45M290 38L312 33" />
          </g>
        </g>
        <path
          className="body"
          d="M6 258L6 166Q7 165 14 165L202 165L202 92L326 92L326 151L545 151C572 151 591 163 596 178C600 187 600 204 600 214Q600 242 587 250L585 258Z"
        />
        <g className="engine-details">
          <path
            fill="currentColor"
            d="M5 169H201V250H5ZM199 98H324V252H199ZM182 92L192 78H332L341 92Z"
          />
          <path d="M16 183H186V237H16ZM211 118H248V179H211ZM260 118H306V179H260Z" />
          <path d="M269 122V173M281 122V173M210 142H245M262 142H305" />
          <path d="M30 186V235M44 186V235M158 186V235M172 186V235M335 153V233M345 153V233M417 153V233M427 153V233M493 153V233M504 153V233M548 151V229M563 153V231" />
          <path d="M324 179H564M324 185H566M327 219H580M327 224H580M575 159Q604 184 582 231" />
          <path d="M21 251H609V263H21Z" />
          <path
            fill="currentColor"
            d="M609 262L663 293V298H631L604 270ZM589 232H629V251H589Z"
          />
          <g fill="currentColor" stroke="none">
            {Array.from({ length: 15 }, (_, i) => (
              <circle key={i} cx={339 + 15 * i} cy={168} r="2.1" />
            ))}
            <path d="M69 209L86 203L100 186L114 203L133 209L113 215L100 232L86 215Z" />
          </g>
          <path d="M222 200H294V222H222Z" stroke="var(--paper)" fill="none" />
          <path d="M233 211H284" stroke="var(--paper)" />
        </g>
        <g className="drivers">
          {[137, 178, 533].map((x) => (
            <Wheel key={x} x={x} y={280} r={19} />
          ))}
          {[255, 333, 411, 489].map((x) => (
            <Wheel key={x} x={x} y={261} r={38} />
          ))}
          <g className="rod" fill="#c46c46">
            <path d="M253 254H489Q499 261 489 268H253Q245 261 253 254Z" />
            {[255, 333, 411, 489].map((x) => (
              <circle key={x} cx={x} cy="261" r="3" />
            ))}
          </g>
        </g>
        <g className="express-details" fill="#a5cddb">
          <path fill="currentColor" d="M6 218H413L445 239H6Z" />
          {Array.from({ length: 12 }, (_, i) => (
            <rect
              key={i}
              x={17 + 32 * i}
              y="222"
              rx="3.5"
              width="23"
              height="13"
              stroke="none"
            />
          ))}
        </g>
        <g className="streamline">
          <path
            d="M461 184Q507 187 546 215L578 237Q538 232 513 217Z"
            fill="currentColor"
          />
          <path
            d="M171 184V216M171 242V284M331 184V216M331 242V284M400 284V207Q400 200 408 200H421V284M13 248H440Q504 248 562 254T672 271"
            strokeWidth="2.5"
            fill="none"
          />
          <path fill="#497a95" d="M7 266H430Q561 268 660 279L632 284H7Z" />
          <path d="M602 253L633 259" strokeWidth="5" />
          <path d="M11 194H379M169 256H308M18 256H148" strokeWidth="1.8" />
        </g>
      </g>
    </svg>
  );
});
// Corresponding points keep the roof, boiler, nose and floor connected for the entire morph.
function trainPainter(svg: SVGSVGElement) {
  const parts = new Map<string, Element>();
  svg
    .querySelectorAll("[class]")
    .forEach((el) => parts.set("." + el.getAttribute("class"), el));
  const bogies = svg.querySelectorAll<SVGGElement>(".bogie");
  const spokes = svg.querySelectorAll(".spokes");
  // The mask and most of the sky remain stationary for many frames.
  const transforms = new Map<string, string>();
  const opacities = new Map<string, number>();
  const set = (name: string, transform: string) => {
    if (transforms.get(name) === transform) return;
    transforms.set(name, transform);
    parts.get(name)!.setAttribute("transform", transform);
  };
  const fade = (name: string, opacity: number) => {
    if (opacities.get(name) === opacity) return;
    opacities.set(name, opacity);
    parts.get(name)!.setAttribute("opacity", String(opacity));
  };
  let lastMorph = -1;
  return (value: number, compact: boolean) => {
    const progress = value / 3,
      night = clamp(value - 2),
      dusk = clamp(value - 1);
    fade(".dusk", dusk);
    fade(".midnight", night);
    fade(".starlight", night);
    set(".edge", compact ? "translate(0 -124)" : "translate(0 0)");
    set(
      ".starlight",
      compact ? "translate(0 -111) scale(1 1.7)" : "translate(0 0)",
    );
    fade(".shadow-fall", dusk * 0.33 + night * 0.67);
    fade(".moon-orbit", night);
    set(
      ".moon-orbit",
      "translate(" +
        (288 + 175 * night) +
        " " +
        (200 - 132 * night - (compact ? 65 : 0)) +
        ")",
    );
    const arc = clamp(value / 2.23);
    const sunY =
      99 + 81 * arc - 57 * Math.sin(arc * Math.PI) - (compact ? 75 : 0);
    set(".sun-orbit", "translate(" + (1030 - 881 * arc) + " " + sunY + ")");
    fade(".sun-orbit", 1 - clamp((progress - 0.685) * 7));

    const f = clamp((value - 0.09) / 0.86),
      t = f * f * (3 - 2 * f);
    const mix = (a: number, b: number) => a + (b - a) * t;
    const old = 1 - clamp(t * 4),
      modern = clamp((t - 0.18) / 0.38);
    const zoom = compact ? 1.37 : 1;
    const x = 32 + (value / 3) * (1256 - zoom * 686);
    set(
      ".carriage",
      "translate(" + x + " 300) scale(" + zoom + ") translate(0 -300)",
    );
    set(".scenery", "translate(" + -69 * value + " 0)");
    parts
      .get(".sleepers")!
      .setAttribute("stroke-dashoffset", String(value * 170));
    if (t === lastMorph && t === 1) return;
    lastMorph = t;
    set(".fittings", "translate(0 180) scale(1 " + old + ") translate(0 -180)");
    fade(".fittings", old);
    fade(".engine-details", old);
    set(".engine-details", "translate(0 " + t * 94 + ")");
    set(
      ".drivers",
      "translate(0 300) scale(1 " + mix(1, 0.72) + ") translate(0 -300)",
    );
    fade(".drivers", 1 - clamp((t - 0.12) * 4));
    bogies.forEach((g) => {
      g.setAttribute(
        "transform",
        "translate(" + g.dataset.x + " 300) scale(" + mix(1, 0.63) + ")",
      );
    });
    set(
      ".running-gear",
      "translate(0 300) scale(1 " + mix(1, 0.44) + ") translate(0 -300)",
    );
    fade(".express-details", modern);
    set(".express-details", "translate(0 " + -9 * (1 - modern) + ")");
    fade(".streamline", clamp((t - 0.65) / 0.35));
    const angle = value * 690;
    if (t < 0.5) {
      spokes.forEach((el) =>
        el.setAttribute("transform", "rotate(" + angle + ")"),
      );
      set(
        ".rod",
        "translate(" +
          Math.cos((angle * Math.PI) / 180) * 10 +
          " " +
          Math.sin((angle * Math.PI) / 180) * 10 +
          ")",
      );
    }
    parts
      .get(".body")!
      .setAttribute(
        "d",
        [
          "M6",
          mix(258, 286),
          "L6",
          mix(166, 194),
          "Q7",
          mix(165, 182),
          14,
          mix(165, 182),
          "L202",
          mix(165, 182),
          "L202",
          mix(92, 182),
          "L326",
          mix(92, 182),
          "L326",
          mix(151, 182),
          "L",
          mix(545, 448),
          mix(151, 182),
          "C",
          mix(572, 512),
          mix(151, 182),
          mix(591, 535),
          mix(163, 212),
          mix(596, 576),
          mix(178, 230),
          "C",
          mix(600, 605),
          mix(187, 243),
          mix(600, 675),
          mix(204, 247),
          mix(600, 684),
          mix(214, 269),
          "Q",
          mix(600, 690),
          mix(242, 283),
          mix(587, 634),
          mix(250, 286),
          "L",
          mix(585, 625),
          mix(258, 286),
          "Z",
        ].join(" "),
      );
  };
}
function JourneyArt() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const rail = root.current!,
      scene = rail.closest("section")!;
    const paint = trainPainter(rail.querySelector("svg")!);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      start = 0,
      length = 1,
      compact = false,
      target = 0,
      current = 0,
      last = 0;
    function tick(now: number) {
      const dt = Math.min(50, now - last);
      last = now;
      current += (target - current) * (1 - Math.exp(-dt / 108));
      if (Math.abs(target - current) < 0.001 || reduced.matches)
        current = target;
      paint(current, compact);
      frame = current === target ? 0 : requestAnimationFrame(tick);
    }
    function scroll() {
      const next = 3 * clamp((scrollY - start) / length);
      if (target === next) return;
      target = next;
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    function measure() {
      compact = innerWidth <= 720 && innerHeight > innerWidth;
      start = scene.getBoundingClientRect().top + scrollY;
      length = scene.offsetHeight - scene.firstElementChild!.clientHeight;
      target = current = 3 * clamp((scrollY - start) / length);
      paint(current, compact);
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    observer.observe(scene);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  return (
    <div className="rail" ref={root}>
      <Train />
    </div>
  );
}
export function Journey() {
  return (
    <Stage id="experience" count={4} title="The journey">
      {(active) => (
        <>
          <JourneyArt />
          <div className="stations">
            {stops.map(([name], i) => (
              <span
                key={name}
                aria-label={name}
                aria-current={active === i ? "step" : undefined}
                className={i <= active ? "reached" : ""}
              >
                0{i + 1}
              </span>
            ))}
          </div>
          <div className="station" key={active} aria-live="polite">
            <small>
              {stops[active][2]}
              {stops[active][3] && " · " + stops[active][3]}
            </small>
            <h3>{stops[active][0]}</h3>
            <p>{stops[active][1]}</p>
          </div>
        </>
      )}
    </Stage>
  );
}
