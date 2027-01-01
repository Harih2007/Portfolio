import { FileLink, fileLink } from "./files";
import { useRef, useState, useEffect } from "react";
import { Sheet, tick } from "./studio";
import { CaseEmblem } from "./drawings";
import { record } from "./events";
import { Arrow } from "./art";
import { Pal } from "./pal";
// UTC dates from the CVE record metadata. No estimates of report or remediation dates.
const dates = [
  ["14", "14", "14"],
  ["15", "15", "16"],
  ["27", "27", "28"],
];
const caseNotes = [
  "A route setting could change how the proxy handled requests. The distinction that mattered here was between a route name and a server instruction.",
  "A request could reach a protected route without the intended sign-in check. The issue sat at the handoff between the proxy and the authentication service.",
  "A saved password belongs to the server it was saved for. Posta could send it to a different server after a host change.",
];

export function Timeline({
  index: initial,
  records,
  origin,
  close,
}: {
  index: number;
  records: string[][];
  origin: DOMRect;
  close: () => void;
}) {
  const [index, select] = useState(initial);
  useEffect(() => record("cve" + index), [index]);
  const item = records[index];
  const id = "CVE-2026-" + item[1];
  return (
    <Sheet title="CVE case files" origin={origin} close={close}>
      <div className="case-board">
        <div className="research-tools">
          <small>Research archive · Public records</small>
          <FileLink hash={fileLink("research", id)} />
        </div>
        <div className="case-pins">
          <svg
            viewBox="0 0 600 64"
            preserveAspectRatio="none"
            fill="none"
            stroke="#a35338"
            strokeWidth="2"
            aria-hidden="true"
          >
            {[100, 300, 500].map((x) => (
              <path key={x} d={"M" + x + " 7 Q" + x + " 45 300 62"} />
            ))}
          </svg>
          {records.map(([name], i) => (
            <button
              key={name}
              aria-pressed={index === i}
              onClick={() => {
                select(i);
                record("cve" + i);
                tick("stamp");
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <article key={id} aria-live="polite" className="case-doc">
          <div className="case-portrait">
            <CaseEmblem index={index} />
            <span>File 0{index + 1}</span>
          </div>
          <small>
            {id} · High {index === 2 ? "7.1" : "8.6"}
          </small>
          <h2>{item[0]}</h2>
          <p>{item[2]}</p>
          <div className="case-observation">
            <small>Why it matters</small>
            <p>{caseNotes[index]}</p>
          </div>
          <ol className="records">
            {["CVE ID reserved", "Record published", "Record updated"].map(
              (event, j) => (
                <li key={event}>
                  <time dateTime={"2026-12-" + dates[index][j]}>
                    {dates[index][j]} Dec 2026
                  </time>
                  <strong>{event}</strong>
                </li>
              ),
            )}
          </ol>
          <div className="study-links">
            <a
              className="pill"
              target="_blank"
              rel="noreferrer"
              href={"https://www.cve.org/CVERecord?id=" + id}
            >
              CVE record <Arrow />
            </a>
            <a
              className="pill"
              target="_blank"
              rel="noreferrer"
              href={"https://www.vulncheck.com/advisories/" + item[3]}
            >
              VulnCheck <Arrow />
            </a>
          </div>
        </article>
      </div>
    </Sheet>
  );
}
export function Tilt() {
  const [available, allow] = useState(false),
    [active, start] = useState(false),
    [denied, refuse] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion:reduce)");
    function sync() {
      allow("DeviceOrientationEvent" in window && !motion.matches);
      if (motion.matches) start(false);
    }
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);
  async function toggle() {
    if (active) {
      start(false);
      return;
    }
    const sensor = DeviceOrientationEvent as typeof DeviceOrientationEvent & {
      requestPermission?: () => Promise<string>;
    };
    try {
      if (
        sensor.requestPermission &&
        (await sensor.requestPermission()) !== "granted"
      ) {
        refuse(true);
        return;
      }
      refuse(false);
      start(true);
    } catch {
      refuse(true);
    }
  }
  useEffect(() => {
    if (!active) return;
    const hero = document.querySelector<HTMLElement>("#home .stage")!;
    let frame = 0,
      base: number | undefined;
    function move(event: DeviceOrientationEvent) {
      if (
        frame ||
        event.gamma === null ||
        event.beta === null ||
        scrollY > innerHeight ||
        document.hidden
      )
        return;
      base ??= event.beta;
      const x = Math.max(-1, Math.min(1, event.gamma / 26)),
        y = Math.max(-1, Math.min(1, (event.beta - base) / 28));
      frame = requestAnimationFrame(() => {
        hero.style.setProperty("--tiltX", x * 8 + "px");
        hero.style.setProperty("--tiltY", y * 6 + "px");
        frame = 0;
      });
    }
    window.addEventListener("deviceorientation", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("deviceorientation", move);
      hero.style.removeProperty("--tiltX");
      hero.style.removeProperty("--tiltY");
    };
  }, [active]);
  return available ? (
    <button className="tilt" aria-pressed={active} onClick={toggle}>
      {denied
        ? "Motion access denied"
        : active
          ? "Turn off tilt"
          : "Enable portrait tilt"}
    </button>
  ) : null;
}
export function Postcard({ email }: { email: string }) {
  const [origin, open] = useState<DOMRect | null>(null),
    [note, write] = useState(""),
    [sent, fold] = useState(false);
  const letter = useRef<HTMLFormElement>(null);
  const href =
    "mailto:" +
    email +
    "?subject=" +
    encodeURIComponent("Hello Hari") +
    "&body=" +
    encodeURIComponent(note.trim());
  function fly() {
    if (sent || !note.trim()) return;
    fold(true);
    tick("flight");
    // Start the handoff inside the activation event so mobile mail apps can open.
    window.location.href = href;
  }
  return (
    <>
      <button
        className="write-note"
        onClick={(e) => {
          open(e.currentTarget.getBoundingClientRect());
          fold(false);
        }}
      >
        Write me a postcard <Arrow />
        <Pal pose="wave" />
      </button>
      {origin && (
        <Sheet
          title="Write a postcard"
          origin={origin}
          close={() => open(null)}
        >
          <small>Air mail · To Hari</small>
          <h2>Say hello</h2>
          <form
            ref={letter}
            className={"postcard" + (sent ? " flying" : "")}
            onSubmit={(e) => {
              e.preventDefault();
              fly();
            }}
          >
            <div className="envelope">
              <label htmlFor="note">To {email}</label>
              <textarea
                id="note"
                maxLength={640}
                rows={5}
                placeholder="Hey Hari, …"
                value={note}
                disabled={sent}
                required
                onChange={(e) => {
                  write(e.target.value);
                  tick("pencil");
                }}
              />
              <small>{note.length} / 640</small>
            </div>
            <svg
              className="fold-plane"
              viewBox="0 0 96 66"
              fill="var(--paper)"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 15L94 4L50 63L41 35L24 46L26 29Z" />
              <path d="M26 29L94 4L41 35L24 46" />
            </svg>
            {sent ? (
              <div className="after-mail" role="status">
                <p>
                  Finish sending in your email app. If it didn’t open, email{" "}
                  {email}.
                </p>
                <button
                  className="game-link"
                  type="button"
                  onClick={() => fold(false)}
                >
                  Return to draft
                </button>
              </div>
            ) : (
              <>
                <button className="pill" type="submit" disabled={!note.trim()}>
                  Open email app <Arrow />
                </button>
                <p>Opens a draft for you to review and send.</p>
              </>
            )}
          </form>
        </Sheet>
      )}
    </>
  );
}
