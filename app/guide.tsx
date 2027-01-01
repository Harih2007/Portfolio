import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { Arrow, Hat } from "./art";
import { Tilt } from "./paper";
import { tick } from "./studio";
import { stops } from "./rail";
import { Commands } from "./commands";
import { fileLink } from "./files";
import { projects, categories } from "./work";
import { Corner, Lens, Blueprint } from "./workbench";
const Souvenir = lazy(() => import("./souvenir"));

// Illustrations retain their original drawing numbers.
export const artwork = [0, 1, 2, 4, 6, 3, 7, 5, 8];
const entries = [
  [
    "home",
    "Hello",
    "Follow the little straw hat from the portrait to the last page. Select HARI at the end to fly home.",
  ],
  [
    "work",
    "Projects",
    "Scroll or swipe through the wheel. Open a case study to try its interactive sketch.",
  ],
  [
    "research",
    "CVE findings",
    "The dates on each card come from the public CVE record. Open one to see its history.",
  ],
  [
    "skills",
    "Skills",
    "Pick a skill to see its connections. The whole spiral shares one continuous pencil line.",
  ],
  [
    "hackathons",
    "Hackathons",
    "The plate reader in RoadVision made the Top 5 at Cyberthon ’26.",
  ],
  [
    "about",
    "About",
    "また明日 means “See you tomorrow.” Look under the little hat on the photo.",
  ],
  [
    "experience",
    "Journey",
    "Watch the sky change as the train leaves campus. Look for the straw hat in the window.",
  ],
  [
    "hobbies",
    "Hobbies",
    "The chess board hides a mate in one. Open Chess to play the position.",
  ],
  [
    "contact",
    "Contact",
    "Save your own souvenir with the stamps you’ve earned along the way.",
  ],
];
export const chapters = artwork.map((i) => entries[i]);
export type Tool = "index" | "quick" | "print" | "making" | "ink" | "draw";
export function desk(tool: Tool) {
  window.dispatchEvent(new CustomEvent("hari:desk", { detail: tool }));
}
const sketches = [
  "M11 33Q9 15 31 15Q50 15 52 33Q65 36 58 42Q30 51 5 40Q1 35 11 33ZM12 28Q31 36 51 27M11 33Q32 41 52 33",
  "M5 46A27 27 0 0 1 59 46M19 46A13 13 0 0 1 45 46M32 9V23M5 22L14 29M59 22L50 29M31 43L46 25",
  "M14 7H51V56H14ZM21 15H44M20 49H45M26 37Q14 23 32 21Q49 23 38 37V42H26ZM28 29V31M36 29V31",
  "M33 32Q29 29 32 26C45 21 47 45 31 45C6 45 7 9 34 10S69 56 30 56Q8 56 4 34M20 12l-2 -6M51 17l6 -6",
  "M9 53C-5 31 60 57 50 31S-6 34 12 13Q25 3 40 18M40 24V5L57 10L40 16M5 50l9 7M6 57l7-8",
  "M12 7H54V56H12ZM6 15H18M6 25H18M6 35H18M6 45H18M24 18H46M24 28H46M24 38H35M43 49L58 34",
  "M5 39V19H33V28H48L58 39V43H5ZM12 43a5 5 0 1 0 10 0M37 43a5 5 0 1 0 10 0M13 25H24V32H13ZM42 27V16H49V28M6 53H59M46 9Q38 4 32 11",
  "M8 56L29 35M23 41L28 46M32 33C14 16 48 -5 56 13S37 47 32 33ZM30 18L46 34M39 13L53 27M29 29L47 10M38 35L55 17",
  "M5 22L59 8L38 55L27 33L17 41L19 29ZM19 29L59 8L27 33L17 41",
];
function Mini({ i }: { i: number }) {
  return (
    <svg
      className="miniature"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={sketches[artwork[i]]} pathLength="1" />
      <path
        className="pencil-trace"
        d={sketches[artwork[i]]}
        pathLength="1"
        stroke="#d47c40"
      />
    </svg>
  );
}
function Quick({
  records,
  email,
  skills,
}: {
  records: string[][];
  email: string;
  skills: string[];
}) {
  const [filter, setFilter] = useState("All");
  return (
    <article className="brief">
      <div className="brief-name">
        <Hat />
        <h2>Hariharan G V</h2>
      </div>
      <p>
        Third-year cybersecurity student at SRMIST Ramapuram. I build AI
        applications and research software vulnerabilities.
      </p>
      <div className="brief-links">
        <a
          href="/assets/resume.pdf"
          download="Hariharan-G-V-Resume.pdf"
          className="pill"
        >
          Résumé <Arrow down />
        </a>
        <a href={"mailto:" + email}>{email}</a>
        <a href="https://github.com/Harih2007">
          GitHub <Arrow />
        </a>
        <a href="https://www.linkedin.com/in/hariharan-g-v/">
          LinkedIn <Arrow />
        </a>
      </div>
      <div className="brief-grid">
        <div>
          <h3>Experience & education</h3>
          {[...stops].reverse().map(([place, role, , date]) => (
            <div key={place}>
              <strong>{place}</strong>
              <p>
                {role}
                {date && " · " + date}
              </p>
            </div>
          ))}
          <h3>Security research</h3>
          {records.map(([name, id]) => (
            <a key={id} href={fileLink("research", "CVE-2026-" + id)}>
              {name} · CVE-2026-{id}
              <Arrow />
            </a>
          ))}
          <h3>Hackathons</h3>
          <a href={fileLink("project", "Faber")}>
            Clash of Commits · Track Prize, Special Mention for Faber ↗
          </a>
          <a href={fileLink("project", "RoadVision")}>
            Cyberthon ’26 · Top 5 with RoadVision ↗
          </a>
        </div>
        <div>
          <h3>Projects</h3>
          <div
            className="brief-filters"
            role="group"
            aria-label="Filter projects"
          >
            {["All", "AI", "Web", "Mobile", "Design"].map((tag) => (
              <button
                key={tag}
                aria-pressed={filter === tag}
                onClick={() => setFilter(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
          {projects.map(
            ([name, description, site], i) =>
              (filter === "All" || categories[i].includes(filter)) && (
                <div className="brief-project" key={name}>
                  <a href={fileLink("project", name)}>
                    <strong>{name}</strong> +
                  </a>
                  {site && (
                    <a href={site} target="_blank" rel="noreferrer">
                      Visit site ↗
                    </a>
                  )}
                  <a
                    href={
                      "https://github.com/Harih2007/" +
                      (i === 6 ? "MANTIS" : name)
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                  <p>{description}</p>
                </div>
              ),
          )}
          <h3>Skills</h3>
          <p>{skills.join(" · ")}</p>
        </div>
      </div>
    </article>
  );
}

export function Guide(props: {
  records: string[][];
  email: string;
  skills: string[];
}) {
  const [tab, choose] = useState<Tool>("index"),
    [active, setActive] = useState(0),
    [lens, inspect] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const modal = ref.current!;
    const progress = document.querySelector(".progress")!;
    function read() {
      setActive(
        Math.max(
          0,
          Array.from(progress.children).findIndex((link) =>
            link.hasAttribute("aria-current"),
          ),
        ),
      );
    }
    const observer = new MutationObserver(read);
    observer.observe(progress, {
      subtree: true,
      attributes: true,
      attributeFilter: ["aria-current"],
    });
    read();
    function open(e: Event) {
      const next = (e as CustomEvent<Tool>).detail;
      inspect(next === "ink");
      if (next === "ink") {
        modal.close();
        return;
      }
      choose(next);
      modal.scrollTop = 0;
      if (!modal.open) {
        modal.showModal();
        tick("paper");
      }
    }
    let pending = 0;
    function search(e: KeyboardEvent) {
      if (
        !(e.ctrlKey || e.metaKey) ||
        e.key.toLowerCase() !== "k" ||
        e.altKey ||
        e.shiftKey ||
        document.querySelector("dialog[open]:not(.folio),.underside.pinned")
      )
        return;
      e.preventDefault();
      desk("index");
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(() =>
        modal.querySelector<HTMLInputElement>("#chapter-search")?.focus(),
      );
    }
    window.addEventListener("keydown", search);
    window.addEventListener("hari:desk", open);
    return () => {
      cancelAnimationFrame(pending);
      window.removeEventListener("keydown", search);
      window.removeEventListener("hari:desk", open);
      observer.disconnect();
      modal.close();
    };
  }, []);
  const tools: [Tool, string][] = [
    ["index", "Chapters"],
    ["quick", "Quick view"],
    ["ink", "Invisible ink"],
    ["draw", "Draw"],
    ["print", "Souvenir"],
    ["making", "Colophon"],
  ];
  return (
    <>
      <dialog
        className="folio"
        aria-label="Portfolio index"
        data-lenis-prevent=""
        ref={ref}
        onClick={(e) => {
          if ((e.target as Element).closest('a[href^="#"]'))
            ref.current?.close();
        }}
      >
        <div className="folio-top">
          <button className="brand" onClick={() => desk("index")}>
            <Hat />
            HARI
          </button>
          <div className="folio-tabs">
            {tools.map(([tool, label]) => (
              <button
                key={tool}
                aria-pressed={tool === tab}
                onClick={() => {
                  desk(tool);
                  tick("paper");
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            className="folio-close dismiss"
            aria-label="Close index"
            onClick={() => ref.current?.close()}
          >
            ×
          </button>
        </div>
        <div className="folio-body" key={tab}>
          {tab === "index" ? (
            <>
              <Commands records={props.records} email={props.email} />
              <small>Sketchbook · Chapter index</small>
              <div className="chapter-list">
                {chapters.map(([id, label], i) => (
                  <a
                    href={"#" + id}
                    key={id}
                    aria-current={i === active ? "location" : undefined}
                  >
                    <Mini i={i} />
                    <div>
                      <small>
                        0{i + 1}
                        {i === active ? " · Here" : ""}
                      </small>
                      <strong>{label}</strong>
                    </div>
                    <Arrow />
                  </a>
                ))}
              </div>
            </>
          ) : tab === "quick" ? (
            <Quick {...props} />
          ) : tab === "making" ? (
            <Blueprint />
          ) : (
            <Suspense fallback={<p>Opening paper…</p>}>
              <Souvenir drawing={tab === "draw"} active={active} />
            </Suspense>
          )}
        </div>
        <div className="folio-foot" hidden={tab !== "index"}>
          <Tilt />
          <span>Drag the folded corner of the page to see how it’s made.</span>
        </div>
      </dialog>
      {lens ? (
        <Lens active={active} close={() => inspect(false)} />
      ) : (
        <Corner active={active} />
      )}
    </>
  );
}
