"use client";
import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { Hat, Word, Ribbon, Stars, Arrow } from "./art";
import { CaseEmblem, Sketch } from "./drawings";
import {
  Stage,
  clamp,
  useNavigation,
  onScrollFrame,
  requestPaint,
} from "./scroll";
import { Journey } from "./rail";
import Work, { CaseStudy, projects } from "./work";
import { Walker, Landmark, MapClouds } from "./map";
import {
  Portrait,
  Progress,
  SoundSwitch,
  switchTheme,
  tick,
  magnet,
  release,
  launch,
  useStudio,
  Sheet,
} from "./studio";
import { Collection, JourneyPrint } from "./collection";
import { record, useRead } from "./events";
import { Pal } from "./pal";
import { Guide, desk } from "./guide";
import { Margin } from "./pad";
import { Timeline, Postcard } from "./paper";
import { orbitPassage, ribbonExit } from "./passage";
import { Archive } from "./archive";
import { fileLink } from "./files";
import { Voyage } from "./voyage";
import { Traveller } from "./traveller";
const Playground = lazy(() => import("./playground"));

const email = "hariharan070620@gmail.com";
function Resume() {
  return (
    <a
      className="pill"
      download="Hariharan-G-V-Resume.pdf"
      href="/assets/resume.pdf"
    >
      Resume <Arrow down />
    </a>
  );
}
function Header() {
  return (
    <header>
      <a className="brand" href="#home">
        <Hat /> HARI
      </a>
      <nav aria-label="Main">
        {["Work", "Hackathons", "Experience", "Skills", "About", "Contact"].map(
          (name) => (
            <a key={name} href={"#" + name.toLowerCase()}>
              {name}
            </a>
          ),
        )}
      </nav>
      <SoundSwitch />
      <button
        className="theme"
        aria-label="Toggle light or dark mode"
        onClick={(e) => switchTheme(e.currentTarget)}
      >
        <svg
          className="sun"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="5" />
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              transform={"rotate(" + i * 45 + " 12 12)"}
              d="M12 1v2"
            />
          ))}
        </svg>
        <svg
          className="moon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        >
          <path d="M20 15A9 9 0 0 1 9 4A9 9 0 1 0 20 15Z" />
        </svg>
      </button>
      <Resume />
      <button
        className="menu index-trigger"
        aria-label="Open chapter index"
        aria-haspopup="dialog"
        onClick={() => desk("index")}
      >
        <span>Index</span>
        <svg
          width="23"
          height="22"
          viewBox="0 0 24 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M2 5H21M2 11H16M2 17H21" />
        </svg>
      </button>
    </header>
  );
}
function Hero() {
  return (
    <section id="home">
      <div className="stage">
        <h1>
          <Word interactive />
        </h1>
        <Ribbon />
        <Portrait />
        <div className="hello">
          <span>Hey, I’m Hari!</span>
          <svg
            viewBox="0 0 120 60"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <path
              pathLength="1"
              d="M5 6Q31 53 60 25C73 4 39 12 55 33Q74 53 113 41L99 36M113 41L103 52"
            />
          </svg>
        </div>
        <Stars />
      </div>
      <div className="intro">
        <div>
          <strong>Hariharan G V</strong>
          <p>
            Cybersecurity <span>•</span> Polyglot <span>•</span> AI Builder
          </p>
        </div>
        <a href="#work" className="scroll-note">
          <Pal pose="wave" />
          Scroll with me
          <svg
            aria-hidden="true"
            viewBox="0 0 112 9"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
          >
            <path pathLength="1" d="M2 7Q48 -1 109 4Q76 4 55 7" />
          </svg>
        </a>
      </div>
    </section>
  );
}
const cves = [
  [
    "Wiredoor",
    "151423",
    "Nginx configuration injection in Wiredoor’s route settings.",
    "wiredoor-before-1.8.3-nginx-configuration-injection-via-skipauthroutes",
  ],
  [
    "GoDoxy",
    "152637",
    "Authentication bypass in GoDoxy’s ForwardAuth middleware.",
    "godoxy-before-0.35.3-authentication-bypass-via-underscore-headers-in-forwardauth",
  ],
  [
    "Posta",
    "160576",
    "Changing the SMTP server host could expose saved credentials.",
    "posta-before-0.24.0-smtp-credential-disclosure-via-smtp-server-host-change",
  ],
];

function Posters({ active }: { active: number }) {
  const [origin, open] = useState<DOMRect | null>(null);
  const deck = useRef<HTMLDivElement>(null);
  useRead(deck, "cve" + active);
  function expand(el: HTMLElement) {
    open(el.getBoundingClientRect());
    record("cve" + active);
  }
  useEffect(() => {
    if (deck.current?.closest(".in-view")) tick("stamp");
  }, [active]);
  return (
    <div className="research">
      <div className="deck" ref={deck}>
        <svg
          className="clothesline"
          viewBox="0 0 400 60"
          aria-hidden="true"
          fill="none"
          stroke="#a68152"
          strokeWidth="3"
        >
          <path d="M1 9Q192 48 399 9" />
          <path strokeDasharray="2 5" stroke="#5b412c" d="M1 9Q192 48 399 9" />
        </svg>
        <Pal pose="detective" />
        {cves.map(([name, id], i) => (
          <article
            key={id}
            className="poster"
            role="button"
            tabIndex={active === i ? 0 : -1}
            aria-label={"View " + name + " timeline"}
            onClick={(e) => {
              if (active === i) expand(e.currentTarget);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                expand(e.currentTarget);
              }
            }}
            aria-hidden={i !== active}
            data-depth={Math.max(-1, i - active)}
            style={{ zIndex: 3 - i }}
          >
            <i className="peg" aria-hidden="true" />
            <strong>WANTED</strong>
            <CaseEmblem index={i} />
            <b>DEAD OR ALIVE</b>
            <h3>{name}</h3>
            <span className="autograph">
              <i>{["⚑", "⚓", "✉"][i]}</i> Hariharan G V
            </span>
          </article>
        ))}
      </div>
      <div className="finding" key={active} aria-live="polite">
        <small key={"stamp" + active}>
          CVE-2026-{cves[active][1]}
          <b>High · {active === 2 ? "7.1" : "8.6"}</b>
        </small>
        <h3>{cves[active][0]}</h3>
        <p>{cves[active][2]}</p>
        <div className="advisory">
          <button onClick={(e) => expand(e.currentTarget)}>Case file +</button>
          <a
            href={"https://www.vulncheck.com/advisories/" + cves[active][3]}
            target="_blank"
            rel="noreferrer"
          >
            VulnCheck <Arrow />
          </a>
        </div>
        {origin && (
          <Timeline
            origin={origin}
            index={active}
            records={cves}
            close={() => open(null)}
          />
        )}
      </div>
    </div>
  );
}
function Research() {
  return (
    <Stage id="research" count={3} title="CVE findings">
      {(active) => <Posters active={active} />}
    </Stage>
  );
}
const skills = [
  "Python",
  "JavaScript",
  "TypeScript",
  "Java",
  "React",
  "Node.js",
  "Tailwind",
  "Three.js",
  "Computer Vision / YOLO",
  "Cybersecurity",
  "Web3 / Algorand",
  "Figma / UI-UX",
  "Git / GitHub",
  "Supabase",
  "C",
  "SQL",
  "Linux",
  "Burp Suite",
  "Wireshark",
  "Docker",
  "Firebase",
  "MongoDB",
  "OpenCV",
];
const icons =
  "Python Javascript Typescript Openjdk React Nodedotjs Tailwindcss Threedotjs Yolo Shield Algorand Figma Github Supabase C Sql Linux Burpsuite Wireshark Docker Firebase Mongodb Opencv".split(
    " ",
  );
// Keep the pitch wider than a logo even at the tightest turn.
function spiral(i: number) {
  const angle = i * 0.58 - 0.65,
    r = 19.4 + 1.11 * i;
  return { angle, r, x: r * Math.cos(angle), y: r * Math.sin(angle) };
}
const positions = skills.map((_, i) => spiral(i));
const spiralPoints = Array.from(
  { length: (skills.length - 1) * 12 + 1 },
  (_, step) => {
    const { x, y } = spiral(step / 12);
    return (50 + x).toFixed(2) + "," + (50 + y).toFixed(2);
  },
).join(" ");
const skillColors = [
  "#3577ab",
  "#e3ae0c",
  "#3178c6",
  "#df6538",
  "#36b1da",
  "#59a744",
  "#16b8dc",
  "#888",
  "#00b5d4",
  "#2476ba",
  "#888",
  "#ed685a",
  "#888",
  "#39b784",
  "#559acf",
  "#477da1",
  "#e9b832",
  "#ff6633",
  "#247db5",
  "#2388ec",
  "#f2971b",
  "#46a146",
  "#cf5552",
];
const groups = [
  [0, 8, 22, 14],
  [1, 2, 4, 5, 6, 7, 11],
  [9, 16, 17, 18],
  [3, 14, 16, 12, 19],
  [5, 13, 15, 20, 21],
  [10, 1, 2, 12],
];
// Only reference implementations supported by repository data.
const workLinks: Record<number, number[]> = {
  0: [1, 2],
  1: [6, 3, 5, 1, 2, 0, 4],
  2: [0],
  4: [0, 3, 4],
  5: [3],
  6: [3],
  7: [4],
  8: [1, 2, 6],
  12: [0, 1, 2, 3, 4, 5, 6],
  13: [0],
  15: [0],
  19: [3, 1, 2],
  22: [1, 2],
};
function Skills() {
  const [picked, pick] = useState(-1);
  const [hover, highlight] = useState(-1);
  const [study, open] = useState<{ index: number; origin: DOMRect } | null>(
    null,
  );
  const focus = hover >= 0 ? hover : picked;
  const neighbors = groups.filter((group) => group.includes(focus)).flat();
  const linked = [...new Set(neighbors)].filter((j) => j !== focus);
  const color = skillColors[focus] || "var(--ink)";
  const related = workLinks[picked];
  const extra =
    picked === 10
      ? ["#experience", "Algorand Blockchain Club"]
      : picked === 11
        ? ["#hobbies", "UI/UX playground"]
        : [9, 17, 18].includes(picked)
          ? ["#research", "CVE findings"]
          : null;
  function dismiss() {
    pick(-1);
    highlight(-1);
  }

  return (
    <section
      id="skills"
      onKeyDown={(e) => {
        if (e.key === "Escape" && !study) dismiss();
      }}
      onClick={(e) => {
        if (!(e.target as Element).closest("button,a,dialog")) dismiss();
      }}
    >
      <div className="stick">
        <svg
          className="rail-link"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path pathLength="1" strokeDasharray="1" />
        </svg>
        <h2>Skills</h2>
        <div
          className="orbit"
          style={{ "--accent": color } as React.CSSProperties}
        >
          <svg className="guide" viewBox="0 0 100 100" aria-hidden="true">
            <polyline
              fill="none"
              stroke="currentColor"
              strokeWidth=".23"
              strokeDasharray=".65 .85"
              points={spiralPoints}
            />
            <polyline
              className="coil-ink"
              fill="none"
              pathLength="1"
              stroke="var(--ink)"
              strokeWidth=".21"
              strokeDasharray="1"
              points={spiralPoints}
            />
            {focus >= 0 && (
              <g
                className="links"
                key={focus}
                fill="none"
                stroke={color}
                strokeWidth=".25"
                strokeDasharray=".62 .72"
              >
                {linked.map((j) => {
                  const a = positions[focus],
                    b = positions[j];
                  return (
                    <path
                      key={j}
                      d={`M${50 + a.x} ${50 + a.y}Q${50 + (a.x + b.x) * 0.7} ${50 + (a.y + b.y) * 0.7} ${50 + b.x} ${50 + b.y}`}
                    />
                  );
                })}
              </g>
            )}
          </svg>
          {skills.map((s, i) => {
            const x = 50 + positions[i].x,
              y = 50 + positions[i].y;
            return (
              <div
                key={s}
                className="planet"
                data-linked={linked.includes(i) || undefined}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") {
                    highlight(i);
                    record("skill" + i);
                  }
                }}
                onPointerLeave={() => highlight(-1)}
                style={{ left: x.toFixed(3) + "%", top: y.toFixed(3) + "%" }}
              >
                <button
                  aria-label={s}
                  aria-pressed={i === picked}
                  onFocus={(e) => {
                    if (e.currentTarget.matches(":focus-visible")) highlight(i);
                  }}
                  onBlur={() => highlight(-1)}
                  onClick={() => {
                    record("skill" + i);
                    pick(picked === i ? -1 : i);
                    tick();
                  }}
                  onPointerMove={magnet}
                  onPointerLeave={release}
                >
                  {i === 9 ? (
                    <svg
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      fill="none"
                      strokeWidth="2"
                    >
                      <path d="M12 2L21 6V12Q21 19 12 22Q3 19 3 12V6ZM8 12L11 15L17 9" />
                    </svg>
                  ) : (
                    <img src={"/assets/" + icons[i] + ".svg"} alt="" />
                  )}
                  <span>{s}</span>
                </button>
              </div>
            );
          })}
        </div>
        {picked >= 0 && (
          <aside className="skill-note" key={picked}>
            <button aria-label="Clear skill" onClick={dismiss}>
              ×
            </button>
            <strong>{skills[picked]}</strong>
            {related ? (
              related.map((index) => (
                <button
                  key={index}
                  onClick={(e) =>
                    open({
                      index,
                      origin: e.currentTarget.getBoundingClientRect(),
                    })
                  }
                >
                  {projects[index][0]} ↗
                </button>
              ))
            ) : extra ? (
              <a href={extra[0]} onClick={dismiss}>
                {extra[1]} ↗
              </a>
            ) : (
              <a
                href={
                  "https://github.com/Harih2007?tab=repositories&q=" +
                  encodeURIComponent(skills[picked])
                }
                target="_blank"
                rel="noreferrer"
              >
                Find on GitHub ↗
              </a>
            )}
          </aside>
        )}
        {study && <CaseStudy {...study} close={() => open(null)} />}
      </div>
    </section>
  );
}

const events = [
  ["Hack to the Future", "2025", "Participant", "Easwari Engineering College"],
  ["NxtGen Hackathon", "", "", ""],
  [
    "Cyberthon’26",
    "2026",
    "Top 5",
    "Built RoadVision to detect and read vehicle number plates.",
  ],
  [
    "Hindsight Hackathon",
    "2026",
    "Participant",
    "TerraShield · Invasive species alerts and map.",
  ],
  [
    "Clash of Commits",
    "VIT Chennai",
    "Track Prize · Special Mention",
    "Built Faber, a shared design canvas.",
  ],
];
function HandTitle({ text }: { text: string }) {
  return (
    <h2 className="hand-title" aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={word} aria-hidden="true">
          {i ? " " : ""}
          {word.split("").map((letter, j) => (
            <i key={j} style={{ "--n": j + i * 3 } as React.CSSProperties}>
              {letter}
            </i>
          ))}
        </span>
      ))}
    </h2>
  );
}
function Story() {
  const path =
    "M25 0C25 50 175 50 175 100S25 150 25 200S175 250 175 300S25 350 25 400";
  return (
    <section id="hackathons" className="space">
      <svg
        className="story-thread"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      >
        <path className="ink-leader" pathLength="1" strokeDasharray="1" />
        <circle className="ink-stop" r="4" fill="var(--paper)" />
        {Array.from({ length: 32 }, (_, i) => (
          <path
            key={i}
            className="paper-ink"
            stroke="none"
            fill={i % 5 === 0 ? "#b48450" : "currentColor"}
            d={
              i % 3 === 0
                ? "M-4 -1L0 -3L4 0L-2 2Z"
                : i % 3 === 1
                  ? "M-2 -3L3 -1L1 3L-2 2Z"
                  : "M-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0"
            }
            opacity="0"
          />
        ))}
        <path className="station-line" pathLength="1" strokeDasharray="1" />
        <path className="station-line" pathLength="1" strokeDasharray="1" />
      </svg>
      <HandTitle text="Hackathons" />
      <svg
        className="cloud-map"
        aria-hidden="true"
        fill="none"
        viewBox="-45 -49 93 60"
      >
        <MapClouds />
      </svg>
      <div className="road">
        <svg
          className="route"
          viewBox="0 0 200 400"
          preserveAspectRatio="none"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          aria-hidden="true"
        >
          <path d={path} />
          <path className="ink" d={path} pathLength="1" strokeDasharray="1" />
          <g className="prints" fill="var(--ink)" stroke="none">
            <path />
          </g>
          <g className="traveler">
            <Walker />
          </g>
        </svg>
        {events.map(([name, date, result, detail], i) => (
          <article key={name}>
            <Landmark i={i} />
            {date && <small>{date}</small>}
            <h3>{name}</h3>
            {result && <em className="result">{result}</em>}
            {detail && <p>{detail}</p>}
            {i >= 2 && (
              <a
                className="event-project"
                href={fileLink("project", projects[[1, 0, 3][i - 2]][0])}
              >
                {projects[[1, 0, 3][i - 2]][0]} <span>Case study ↗</span>
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
const phrases = [
  ["また明日！", "Mata ashita", "See you tomorrow!"],
  ["一歩ずつ", "Ippo zutsu", "One step at a time."],
  ["ありがとう", "Arigatō", "Thank you."],
];
function About() {
  const [secret, show] = useState(false);
  const [phrase, turn] = useState(0);
  return (
    <section id="about">
      <Margin />
      <svg
        className="journal-line"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path pathLength="1" strokeDasharray="1" />
        <g>
          <path
            pathLength="1"
            strokeDasharray="1"
            d="M-28 7Q-31 -21 -4 -21Q26 -23 28 6Q58 13 26 19Q-14 26 -39 16Q-51 10 -28 7Q-4 18 28 6M-28 1Q0 12 27 0M-14 -14l-6 9m13 -10 -5 11m-11 -8 14 6M35 -14l9 -10m-2 20 14 -4"
          />
        </g>
      </svg>
      <div className="notebook">
        <div className="leaf" aria-hidden="true" />
        <div className="binding" aria-hidden="true" />
        <div className="scraps">
          <div className="photo">
            <img
              src="/assets/hero-sketchy-strawhat.webp"
              loading="lazy"
              alt=""
            />
            <em>Hariharan G V</em>
          </div>
          <Stars />
          <button
            className="secret-hat"
            aria-label="Reveal a note"
            aria-pressed={secret}
            onClick={() => {
              if (!secret) record("note");
              show(!secret);
              tick("paper");
            }}
          >
            <Hat />
          </button>
          {secret && (
            <button
              className="secret-note"
              aria-label={"Next Japanese note. " + phrases[phrase].join(", ")}
              onClick={() => {
                turn((phrase + 1) % phrases.length);
                tick("paper");
              }}
            >
              <span key={phrase} aria-live="polite">
                <b lang="ja">{phrases[phrase][0]}</b>
                <i>{phrases[phrase][1]}</i>
                {phrases[phrase][2]}
              </span>
              <small>{phrase + 1} / 3　↻</small>
            </button>
          )}
          <svg
            viewBox="0 0 260 64"
            className="flourish"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          >
            <path
              d="M10 36Q115 13 161 23L56 47Q152 24 251 28M215 9L238 4M222 15L246 12"
              pathLength="1"
            />
          </svg>
        </div>
        <article>
          <HandTitle text="About me" />
          <p>
            I'm Hari, a third-year cybersecurity student at SRMIST Ramapuram and
            a <mark>polyglot in the making</mark>. I build secure applications,
            from AI systems that read number plates and find objects by voice to
            tools that hunt real vulnerabilities. <mark>Three CVEs</mark> in,
            hackathons most weekends, always building the next thing. Off
            screen: anime, learning Japanese, 1150-rated chess, badminton and
            video editing.
          </p>
          <blockquote>
            “As long as I live, there are infinite chances.”
          </blockquote>
          <svg
            className="signature"
            aria-label="Hari"
            role="img"
            viewBox="0 0 200 76"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              pathLength="1"
              d="M11 35C32 22 50 -7 41 17L20 62Q43 34 73 28C104 -15 70 2 55 59Q49 74 85 36C73 27 59 59 74 53L90 35Q78 66 103 36Q106 29 99 53Q113 31 122 36Q114 46 135 36C117 64 145 46 163 30M140 22l3 -4M37 70Q110 49 189 51"
            />
          </svg>
        </article>
      </div>
    </section>
  );
}
const hobbies = [
  [
    "Chess",
    "Openings / Tactics / Endgames",
    "One move can change which squares are safe and which pieces need defending.",
  ],
  [
    "Badminton",
    "Serves / Rallies / Footwork",
    "Quick changes of direction and the challenge of keeping a rally going.",
  ],
  [
    "Video Editing",
    "Cuts / Timing / Sound",
    "Finding the cut that makes a sequence feel right.",
  ],
  [
    "Anime",
    "Characters / Worlds / Art",
    "A few lines can give a character a whole personality.",
  ],
  [
    "UI/UX Design",
    "Sketches / Layouts / Prototypes",
    "Sketching different ways to make an interface easier to use.",
  ],
];
function Hobbies() {
  const [active, set] = useState(0);
  const [game, play] = useState<{ i: number; origin: DOMRect } | null>(null);
  return (
    <section className="hobbies space" id="hobbies" data-hobby={active}>
      <Pal pose="serve" />
      <h2>Hobbies</h2>
      <div>
        {hobbies.map(([name, tags, copy], i) => (
          <button
            key={name}
            aria-expanded={active === i}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) set(i);
            }}
            onPointerEnter={(e) => {
              if (!game && e.pointerType === "mouse") set(i);
            }}
            aria-haspopup="dialog"
            onClick={(e) => {
              if (active !== i) {
                set(i);
                tick();
                return;
              }
              play({ i, origin: e.currentTarget.getBoundingClientRect() });
            }}
          >
            <span>0{i + 1}</span>
            <strong>{name}</strong>
            <span className="mini">
              <Sketch i={i} />
            </span>
            <div>
              <small>{tags}</small>
              <Sketch i={i} />
              <p>{copy}</p>
              <b className="play-link">
                {
                  [
                    "Solve a puzzle",
                    "Start a rally",
                    "Scrub a cut",
                    "Flip the panels",
                    "Arrange a layout",
                  ][i]
                }{" "}
                ↗
              </b>
            </div>
          </button>
        ))}
      </div>
      {game && (
        <Sheet
          title={hobbies[game.i][0]}
          origin={game.origin}
          close={() => play(null)}
        >
          <small>Off screen / 0{game.i + 1}</small>
          <h2>{hobbies[game.i][0]}</h2>
          <Suspense fallback={<p>Opening…</p>}>
            <Playground index={game.i} />
          </Suspense>
        </Sheet>
      )}
    </section>
  );
}

function Contact() {
  const [copied, notify] = useState("");
  const reset = useRef(0);
  useEffect(() => () => clearTimeout(reset.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      notify("Copied");
      tick();
    } catch {
      const selection = getSelection(),
        range = document.createRange();
      range.selectNodeContents(document.querySelector(".address")!.firstChild!);
      selection?.removeAllRanges();
      selection?.addRange(range);
      notify("Selected");
    }
    clearTimeout(reset.current);
    reset.current = window.setTimeout(() => notify(""), 1800);
  }
  return (
    <footer id="contact">
      <HandTitle text="Get in touch" />
      <Postcard email={email} />
      <aside className="footer-extras">
        <button onClick={() => desk("print")}>Take a souvenir</button>
        <button onClick={() => desk("making")}>How it’s made</button>
        <button onClick={() => desk("quick")}>Quick view</button>
      </aside>
      <div>
        <span className="mail-line">
          <svg
            className="airmail"
            viewBox="0 0 300 82"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M290 56 C240 54 210 -9 163 17 S166 68 169 36 S104 22 46 58"
              strokeDasharray="4 6"
            />
            <g>
              <path d="M4 75L40 39L42 54L57 59Z" fill="var(--paper)" />
              <path d="M4 75L42 54L30 59L40 39" />
            </g>
          </svg>
          <a className="address" href={"mailto:" + email}>
            {email} <Arrow />
          </a>
          <button
            className="copy-mail"
            onClick={copy}
            aria-label="Copy email address"
            title="Copy email address"
          >
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              {copied === "Copied" ? (
                <path d="M4 12L10 18L21 5" />
              ) : (
                <path d="M9 9H21V21H9ZM15 6V3H3V15H6" />
              )}
            </svg>
            <span role="status">{copied}</span>
          </button>
        </span>
        <a
          onPointerMove={magnet}
          onPointerLeave={release}
          href="https://github.com/Harih2007"
        >
          GitHub <Arrow />
        </a>
        <a
          onPointerMove={magnet}
          onPointerLeave={release}
          href="https://www.linkedin.com/in/hariharan-g-v/"
        >
          LinkedIn <Arrow />
        </a>
        <Resume />
      </div>
      <p className="farewell">
        Thanks for coming along.
        <span className="sign-off" aria-label="Hari" role="img">
          <svg
            aria-hidden="true"
            viewBox="0 0 200 76"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              pathLength="1"
              d="M11 35C32 22 50 -7 41 17L20 62Q43 34 73 28C104 -15 70 2 55 59Q49 74 85 36C73 27 59 59 74 53L90 35Q78 66 103 36Q106 29 99 53Q113 31 122 36Q114 46 135 36C117 64 145 46 163 30M140 22l3 -4M37 70Q110 49 189 51"
            />
          </svg>
        </span>
      </p>
      <a className="end" onClick={launch} href="#home" aria-label="Back to top">
        <JourneyPrint />
        <svg
          className="brim-impact"
          viewBox="0 0 220 76"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M26 44L8 34M30 31L21 16M193 32L208 18M197 45L217 40" />
        </svg>
        <span className="home-note" aria-hidden="true">
          Back to the start
        </span>
        <Word />
        <Hat />
      </a>
    </footer>
  );
}

function useScrollArt() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion:reduce)");
    const orbit = document.querySelector<HTMLElement>(".orbit")!,
      skills = document.getElementById("skills")!,
      road = document.querySelector<HTMLElement>(".road")!,
      ribbon = document.querySelector<SVGSVGElement>(".ribbon")!;
    const planets = Array.from(orbit.querySelectorAll<HTMLElement>(".planet"));
    const tips = planets.map(
      (el) => el.lastElementChild!.lastElementChild as HTMLElement,
    );
    const entries = Array.from(road.querySelectorAll("article"));
    const ink = road.querySelector<SVGPathElement>(".ink")!,
      lead = road.querySelector<SVGGElement>(".traveler")!,
      steps = road.querySelector<SVGPathElement>(".prints path")!,
      first = road.querySelector("path")!;
    let length = 0,
      size = 0,
      skillsTop = 0,
      skillsHeight = 0,
      roadTop = 0,
      stageHeight = 0,
      roadHeight = 0;
    const passage = orbitPassage(orbit);
    let stride = 0,
      prevCount = -1;
    let marks: string[] = [];
    let footprints: string[] = [];
    let samples: DOMPoint[] = [];
    let pause = 0,
      pathWidth = -1,
      pathHeight = -1;
    function measure() {
      const a = skills.getBoundingClientRect(),
        b = road.getBoundingClientRect();
      skillsTop = a.top + scrollY;
      skillsHeight = a.height;
      roadTop = b.top + scrollY;
      roadHeight = b.height;
      stageHeight = (skills.firstElementChild as HTMLElement).offsetHeight;
      orbitFrame = NaN;
      size = orbit.clientWidth;
      passage.measure();
      const svg = ink.ownerSVGElement!;
      const width = svg.clientWidth,
        height = svg.clientHeight,
        unit = height / 4;
      if (width === pathWidth && height === pathHeight) return;
      pathWidth = width;
      pathHeight = height;
      const x1 = Math.max(10, width * 0.125),
        x2 = width - x1;
      const path =
        "M" +
        x1 +
        " 0 " +
        Array.from({ length: 4 }, (_, i) => {
          const x = i % 2 === 0 ? x1 : x2,
            y = i % 2 === 0 ? x2 : x1,
            mid = (i + 0.5) * unit;
          return ["C", x, mid, y, mid, y, (i + 1) * unit].join(" ");
        }).join(" ");
      svg.setAttribute("viewBox", "0 0 " + width + " " + height);
      first.setAttribute("d", path);
      ink.setAttribute("d", path);
      length = ink.getTotalLength();
      samples = Array.from({ length: 257 }, (_, i) =>
        ink.getPointAtLength((length * i) / 256),
      );
      stride = width < 100 ? 0.57 : width < 180 ? 0.8 : 1.04;
      const n = Math.floor(length / (width < 100 ? 13 : 19));
      marks = Array.from({ length: n }, (_, i) => {
        const position = ((i + 0.46) / n) * 256;
        const idx = Math.min(255, Math.floor(position));
        const a = samples[idx],
          next = samples[idx + 1];
        const p = {
          x: a.x + (next.x - a.x) * (position - idx),
          y: a.y + (next.y - a.y) * (position - idx),
        };
        const angle = Math.atan2(next.y - a.y, next.x - a.x),
          dx = Math.cos(angle),
          dy = Math.sin(angle);
        const side = (i % 2 ? 1 : -1) * stride * 4.2;
        const x = p.x + side * dy,
          y = p.y - side * dx;
        return (
          "M" +
          x.toFixed(1) +
          " " +
          y.toFixed(1) +
          "a" +
          4 * stride +
          " " +
          2.3 * stride +
          " " +
          ((angle * 180) / Math.PI).toFixed(1) +
          " 1 0 " +
          (dx * 0.07).toFixed(3) +
          " " +
          (dy * 0.07).toFixed(3) +
          "Z"
        );
      });
      prevCount = -1;
      footprints = [""];
    }
    let ribbonVisible = true;
    let ribbonText = true;
    function syncRibbon() {
      const paused =
        reduced.matches || !ribbonVisible || !ribbonText || document.hidden;
      if (paused === ribbon.animationsPaused()) return;
      if (paused) ribbon.pauseAnimations();
      else ribbon.unpauseAnimations();
    }
    const observer = new IntersectionObserver(
      (items) => {
        for (const { isIntersecting, target } of items) {
          if (target === ribbon) {
            ribbonVisible = isIntersecting;
            syncRibbon();
          } else if (isIntersecting) target.classList.add("visible");
        }
      },
      { rootMargin: "0px 0px -5%" },
    );
    document
      .querySelectorAll(
        "h2,.notebook,.hobbies>div,.end,.ribbon,.intro,.stage,.research,.wheel,.rail",
      )
      .forEach((node) => observer.observe(node));
    let orbitVisible: boolean | undefined;
    let orbitFrame = NaN;
    let settleOrbit = 0;
    const idleOrbit = () => {
      settleOrbit = 0;
      orbit.removeAttribute("data-spinning");
    };
    let lastProgress = -1;
    function draw(scroll: number, w: number, h: number) {
      const textVisible = scroll < stageHeight * ribbonExit;
      if (ribbonText !== textVisible) {
        ribbonText = textVisible;
        syncRibbon();
      }
      const a = {
          top: skillsTop - scroll,
          bottom: skillsTop + skillsHeight - scroll,
          height: skillsHeight,
        },
        b = {
          top: roadTop - scroll,
          bottom: roadTop + roadHeight - scroll,
          height: roadHeight,
        };
      // Avoid updating the individual logos while only the train is visible.
      const seen = a.bottom > -h * 0.36 && a.top < h * 1.05;
      if (seen !== orbitVisible) {
        if (seen) orbitFrame = NaN;
        orbitVisible = seen;
        orbit.style.visibility = seen ? "" : "hidden";
      }
      // The sticky composition uses svh. Browser chrome resizing on a
      // phone must not move the spiral relative to its buttons.
      const frame = reduced.matches
        ? 0
        : Math.max(-stageHeight * 0.74, Math.min(a.height, -a.top));
      if (seen && orbitFrame !== frame) {
        // The scroll already supplies motion. Pause the secondary logo bob
        // while the reader is turning the spiral, then resume in place.
        if (!reduced.matches && Number.isFinite(orbitFrame)) {
          if (!settleOrbit) orbit.setAttribute("data-spinning", "");
          clearTimeout(settleOrbit);
          settleOrbit = window.setTimeout(idleOrbit, 128);
        }
        orbitFrame = frame;
        const p = clamp((stageHeight - a.top) / (a.height + stageHeight)),
          spin = reduced.matches ? 0 : (p - 0.5) * 340;
        const zoom = reduced.matches ? 1 : 0.84 + 0.16 * Math.sin(Math.PI * p);
        const stretch = Math.min(1.38, (w * 0.96) / size);
        const vertical = Math.max(
          1,
          Math.min(1.42, (stageHeight * 0.83) / size),
        );
        const radians = (spin * Math.PI) / 180;
        const pose = passage.frame(
          scroll,
          reduced.matches,
          radians,
          zoom * stretch,
          zoom * vertical,
        );
        const cos = Math.cos(radians),
          sin = Math.sin(radians);
        const unit = size / 100,
          radius = unit * zoom;
        planets.forEach((node, i) => {
          const { x, y, r } = positions[i];
          const rotatedX = x * cos - y * sin;
          const dx = rotatedX * radius * stretch,
            dy = (x * sin + y * cos) * radius * vertical;
          const point = pose(i, dx, dy);
          const hidden = point.logo < 0.9;
          if (node.inert !== hidden) node.inert = hidden;
          if (point.opacity === 0) {
            if (node.style.opacity !== "0") node.style.opacity = "0";
            return;
          }
          const left = point.x - unit * x,
            top = point.y - unit * y;
          const opacity = point.opacity === 1 ? "" : point.opacity.toFixed(3);
          if (node.style.opacity !== opacity) node.style.opacity = opacity;
          const logo = point.logo === 1 ? "1" : point.logo.toFixed(3);
          if (node.style.getPropertyValue("--logo") !== logo)
            node.style.setProperty("--logo", logo);
          const scale =
            point.size * zoom * (i < 3 ? 0.94 : 1 + (0.042 * rotatedX) / r);
          node.style.transform =
            "translate(-50%,-50%) translate3d(" +
            left.toFixed(2) +
            "px," +
            top.toFixed(2) +
            "px,0) scale(" +
            scale.toFixed(4) +
            ")";
          if (hidden) return;
          const middle = w / 2 + dx;
          const adjust =
            Math.max(0, 85 - middle) - Math.max(0, middle - w + 85);
          const tooltip = tips[i];
          if (adjust || tooltip.style.transform)
            tooltip.style.transform = adjust
              ? "translateX(" + adjust / (scale * 1.26) + "px)"
              : "";
          const above =
            dy < 0 && h / 2 + dy > size * 0.08 + Math.max(120, h * 0.09 + 57);
          node.classList.toggle(
            "low",
            above || dy > stageHeight / 2 - size * 0.11 - 58,
          );
          node.classList.toggle("left-half", dx < 0);
        });
      }
      if (b.bottom > 0 && b.top < h) {
        const progress = reduced.matches
          ? 1
          : clamp((((stageHeight * 0.61 - b.top) / b.height) * 5 - 0.5) / 4);
        if (progress === lastProgress && prevCount >= 0) return;
        lastProgress = progress;
        const at = Math.min(255, Math.floor(progress * 256));
        const start = samples[at],
          end = samples[at + 1],
          fraction = progress * 256 - at;
        const point = {
          x: start.x + (end.x - start.x) * fraction,
          y: start.y + (end.y - start.y) * fraction,
        };
        const count = Math.round(marks.length * progress);
        if (count !== prevCount) {
          // Reuse the path prefixes when the reader scrolls back.
          while (footprints.length <= count) {
            const last = footprints.length - 1;
            footprints.push(footprints[last] + " " + marks[last]);
          }
          steps.setAttribute("d", footprints[count]);
          prevCount = count;
          if (count > 0 && !reduced.matches) tick("pencil");
          lead.classList.add("walking");
          clearTimeout(pause);
          pause = window.setTimeout(
            () => lead.classList.remove("walking"),
            190,
          );
        }
        lead.setAttribute(
          "transform",
          "translate(" +
            point.x +
            " " +
            point.y +
            ") scale(" +
            ((progress > 0.25 && progress < 0.5) || progress > 0.75
              ? -stride
              : stride) +
            " " +
            stride +
            ")",
        );
        ink.style.strokeDashoffset = String(1 - progress);
        entries.forEach((node, i) =>
          node.classList.toggle("past", progress >= i / 4),
        );
      }
    }
    const resize = () => {
      measure();
      requestPaint();
    };
    function sync() {
      orbitFrame = NaN;
      syncRibbon();
      requestPaint();
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(document.body);
    resizeObserver.observe(orbit);
    resizeObserver.observe(road);
    measure();
    const unsubscribe = onScrollFrame(draw);
    window.addEventListener("resize", requestPaint);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      clearTimeout(pause);
      clearTimeout(settleOrbit);
      idleOrbit();
      observer.disconnect();
      resizeObserver.disconnect();
      unsubscribe();
      window.removeEventListener("resize", requestPaint);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);
}
export default function Page() {
  useNavigation();
  useStudio();
  useScrollArt();
  return (
    <>
      <a className="skip-main" href="#work">
        Skip to projects
      </a>
      <Header />
      <Progress />
      <Voyage />
      <Traveller />
      <Collection />
      <Archive records={cves} />
      <Guide records={cves} email={email} skills={skills} />
      <main>
        <Hero />
        <Work />
        <Research />
        <Story />
        <Journey />
        <Skills />
        <Hobbies />
        <About />
        <Contact />
      </main>
    </>
  );
}
