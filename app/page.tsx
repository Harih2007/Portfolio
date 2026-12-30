"use client";
import { useEffect, useState } from "react";
import { Hat, Word, Ribbon, Stars, Arrow } from "./art";
import { Skull, Sketch } from "./drawings";
import { Stage, clamp, useNavigation } from "./scroll";
import { Journey } from "./rail";
import Work from "./work";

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
  const [open, toggle] = useState(false);
  return (
    <header
      className={open ? "expanded" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <a className="brand" href="#home" onClick={() => toggle(false)}>
        <Hat /> HARI
      </a>
      <nav className={open ? "open" : ""}>
        {["Work", "Skills", "Hackathons", "About", "Experience", "Contact"].map(
          (name) => (
            <a
              key={name}
              href={"#" + name.toLowerCase()}
              onClick={() => toggle(false)}
            >
              {name}
            </a>
          ),
        )}
      </nav>
      <button
        className="theme"
        aria-label="Toggle light or dark mode"
        onClick={() => {
          const dark = document.documentElement.classList.toggle("dark");
          try {
            localStorage.theme = dark ? "dark" : "light";
          } catch {}
        }}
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
        className="menu"
        aria-expanded={open}
        aria-label="Menu"
        onClick={() => toggle(!open)}
      >
        {open ? "×" : "☰"}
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
        <div className="portrait">
          <img
            fetchPriority="high"
            src="/assets/hero-sketchy-strawhat.webp"
            alt="Sketch of Hariharan in a straw hat"
          />
        </div>
        <div className="hello">
          Hey, I’m Hari!
          <svg
            viewBox="0 0 120 60"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <path d="M5 6Q31 53 60 25C73 4 39 12 55 33Q74 53 113 41L99 36M113 41L103 52" />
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
        <span className="scroll-note">Scroll to explore</span>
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

function Research() {
  return (
    <Stage id="research" count={3} title="CVE findings">
      {(active) => (
        <div className="research">
          <div className="deck">
            {cves.map(([name, id], i) => (
              <article
                key={id}
                className="poster"
                aria-hidden={i !== active}
                data-depth={Math.max(-1, i - active)}
                style={{ zIndex: 3 - i }}
              >
                <strong>WANTED</strong>
                <Skull index={i} />
                <b>DEAD OR ALIVE</b>
                <h3>{name}</h3>
                <span>✦　MARINE　✦</span>
              </article>
            ))}
          </div>
          <div className="finding" key={active} aria-live="polite">
            <small>
              CVE-2026-{cves[active][1]}
              <b>High · {active === 2 ? "7.1" : "8.6"}</b>
            </small>
            <h3>{cves[active][0]}</h3>
            <p>{cves[active][2]}</p>
            <a
              href={"https://www.vulncheck.com/advisories/" + cves[active][3]}
              target="_blank"
              rel="noreferrer"
            >
              VulnCheck <Arrow />
            </a>
          </div>
        </div>
      )}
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
function Skills() {
  const [picked, pick] = useState(-1);
  return (
    <section id="skills">
      <div className="stick">
        <h2>Skills</h2>
        <div className="orbit">
          <svg className="guide" viewBox="0 0 100 100" aria-hidden="true">
            <polyline
              fill="none"
              stroke="currentColor"
              strokeWidth=".23"
              strokeDasharray=".65 .85"
              points={Array.from(
                { length: (skills.length - 1) * 12 + 1 },
                (_, step) => {
                  const { x, y } = spiral(step / 12);
                  return (50 + x).toFixed(2) + "," + (50 + y).toFixed(2);
                },
              ).join(" ")}
            />
          </svg>
          {skills.map((s, i) => {
            const x = 50 + positions[i].x,
              y = 50 + positions[i].y;
            return (
              <div
                key={s}
                className="planet"
                style={{ left: x.toFixed(3) + "%", top: y.toFixed(3) + "%" }}
              >
                <button
                  aria-label={s}
                  aria-pressed={i === picked}
                  onClick={() => pick(picked === i ? -1 : i)}
                  onBlur={() => pick(-1)}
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
      </div>
    </section>
  );
}

const events = [
  ["Hack to the Future", "2025", "Participant", "Easwari Engineering College"],
  [
    "NxtGen Hackathon",
    "Mar 2026",
    "Participant",
    "Destination Mall Innovation Sprint at SRMIST × TN Startup.",
  ],
  [
    "Cyberthon’26",
    "Mar 2026",
    "Top 5",
    "Built RoadVision to detect and read vehicle number plates.",
  ],
  [
    "Hindsight Hackathon",
    "Apr 2026",
    "Participant",
    "Built the live alerts map and statistics pipeline for TerraShield.",
  ],
  [
    "Clash of Commits",
    "Dec 2026",
    "Track Prize · Special Mention",
    "Won the Web Development track prize at VIT Chennai with Faber, a collaborative design tool.",
  ],
];
function Story() {
  const path =
    "M25 0C25 50 175 50 175 100S25 150 25 200S175 250 175 300S25 350 25 400";
  return (
    <section id="hackathons" className="space">
      <h2>Hackathons</h2>
      <div className="road">
        <svg
          viewBox="0 0 200 400"
          preserveAspectRatio="none"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          aria-hidden="true"
        >
          <path d={path} />
          <path className="ink" d={path} pathLength="1" strokeDasharray="1" />
          <circle
            className="lead"
            r="7"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="4"
          />
        </svg>
        {events.map(([name, date, result, detail]) => (
          <article key={name}>
            <small>{date}</small>
            <h3>{name}</h3>
            <em>{result}</em>
            <p>{detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
function About() {
  return (
    <section id="about">
      <div className="notebook">
        <div className="leaf" aria-hidden="true" />
        <div className="binding" aria-hidden="true" />
        <div className="scraps" aria-hidden="true">
          <div className="photo">
            <img
              src="/assets/hero-sketchy-strawhat.webp"
              loading="lazy"
              alt=""
            />
            <em>Hariharan G V</em>
          </div>
          <Stars />
          <Hat />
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
          <h2>About me</h2>
          <p>
            I'm Hari, a third-year cybersecurity student at SRMIST Ramapuram and
            a polyglot in the making. I build secure applications, from AI
            systems that read number plates and find objects by voice to tools
            that hunt real vulnerabilities. Three CVEs in, hackathons most
            weekends, always building the next thing. Off screen: anime,
            learning Japanese, 1150-rated chess, badminton and video editing.
          </p>
          <blockquote>
            “As long as I live, there are infinite chances.”
          </blockquote>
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
  return (
    <section className="hobbies space">
      <h2>Hobbies</h2>
      <div>
        {hobbies.map(([name, tags, copy], i) => (
          <button
            key={name}
            aria-expanded={active === i}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") set(i);
            }}
            onClick={() => set(i)}
          >
            <span>00-{i + 1}</span>
            <strong>{name}</strong>
            <span className="mini">
              <Sketch i={i} />
            </span>
            <div>
              <small>{tags}</small>
              <Sketch i={i} />
              <p>{copy}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact">
      <h2>Get in touch</h2>
      <div>
        <a href={"mailto:" + email}>
          {email} <Arrow />
        </a>
        <a href="https://github.com/Harih2007">
          GitHub <Arrow />
        </a>
        <a href="https://www.linkedin.com/in/hariharan-g-v/">
          LinkedIn <Arrow />
        </a>
        <Resume />
      </div>
      <a className="end" href="#home" aria-label="Back to top">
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
    const entries = Array.from(road.querySelectorAll("article"));
    const ink = road.querySelector<SVGPathElement>(".ink")!,
      lead = road.querySelector("circle")!,
      first = road.querySelector("path")!;
    let length = 0,
      size = 0,
      skillsTop = 0,
      skillsHeight = 0,
      roadTop = 0,
      roadHeight = 0;
    function measure() {
      const a = skills.getBoundingClientRect(),
        b = road.getBoundingClientRect();
      skillsTop = a.top + scrollY;
      skillsHeight = a.height;
      roadTop = b.top + scrollY;
      roadHeight = b.height;
      size = orbit.clientWidth;
      const svg = ink.ownerSVGElement!;
      const width = svg.clientWidth,
        height = svg.clientHeight,
        unit = height / 4;
      const x1 = width * 0.125,
        x2 = width * 0.875;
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
    }
    const observer = new IntersectionObserver(
      (items) => {
        for (const { isIntersecting, target } of items) {
          if (target === ribbon) {
            if (!isIntersecting || reduced.matches) ribbon.pauseAnimations();
            else ribbon.unpauseAnimations();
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
    let frame = 0;
    function draw() {
      frame = 0;
      const h = innerHeight,
        w = innerWidth,
        a = {
          top: skillsTop - scrollY,
          bottom: skillsTop + skillsHeight - scrollY,
          height: skillsHeight,
        },
        b = {
          top: roadTop - scrollY,
          bottom: roadTop + roadHeight - scrollY,
          height: roadHeight,
        };
      if (a.bottom > 0 && a.top < h) {
        const p = clamp((h - a.top) / (a.height + h)),
          spin = reduced.matches ? 0 : (p - 0.5) * 340;
        const zoom = reduced.matches ? 1 : 0.84 + 0.16 * Math.sin(Math.PI * p);
        const stretch = Math.min(1.38, (w * 0.96) / size);
        const vertical = Math.max(1, Math.min(1.42, (h * 0.83) / size));
        const radians = (spin * Math.PI) / 180;
        const guide = orbit.firstElementChild as SVGSVGElement;
        guide.style.transform =
          "scale(" +
          zoom * stretch +
          "," +
          zoom * vertical +
          ") rotate(" +
          spin +
          "deg)";
        planets.forEach((node, i) => {
          const { angle, r, x, y } = positions[i];
          const a = angle + radians,
            radius = ((r * size) / 100) * zoom;
          const dx = radius * Math.cos(a) * stretch,
            dy = radius * Math.sin(a) * vertical;
          const left = dx - (size * x) / 100,
            top = dy - (size * y) / 100;
          const scale = zoom * (i < 3 ? 0.94 : 1 + 0.042 * Math.cos(a));
          node.style.transform =
            "translate3d(calc(-50% + " +
            left +
            "px),calc(-50% + " +
            top +
            "px),0) scale(" +
            scale +
            ")";
          const middle = w / 2 + dx;
          const adjust =
            Math.max(0, 85 - middle) - Math.max(0, middle - w + 85);
          const tooltip = node.lastElementChild!
            .lastElementChild as HTMLElement;
          if (adjust || tooltip.style.transform)
            tooltip.style.transform = adjust
              ? "translateX(" + adjust / (scale * 1.26) + "px)"
              : "";
          const above =
            dy < 0 && h / 2 + dy > size * 0.08 + Math.max(120, h * 0.09 + 57);
          node.classList.toggle("low", above || dy > h / 2 - size * 0.11 - 58);
          node.classList.toggle("left-half", dx < 0);
        });
      }
      if (b.bottom > 0 && b.top < h) {
        const progress = reduced.matches
          ? 1
          : clamp((((h * 0.61 - b.top) / b.height) * 5 - 0.5) / 4);
        const point = ink.getPointAtLength(length * progress);
        lead.setAttribute(
          "transform",
          "translate(" + point.x + " " + point.y + ")",
        );
        ink.style.strokeDashoffset = String(1 - progress);
        entries.forEach((node, i) =>
          node.classList.toggle("past", progress >= i / 4),
        );
      }
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      measure();
      queue();
    };
    function sync() {
      if (reduced.matches) ribbon.pauseAnimations();
      else ribbon.unpauseAnimations();
      queue();
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(document.body);
    measure();
    draw();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", resize);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", resize);
      reduced.removeEventListener("change", sync);
    };
  }, []);
}
export default function Page() {
  useNavigation();
  useScrollArt();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <Research />
        <Skills />
        <Story />
        <About />
        <Journey />
        <Hobbies />
        <Contact />
      </main>
    </>
  );
}
