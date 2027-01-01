import { useEffect, useState } from "react";
import { Sheet, tick } from "./studio";
import { Hat } from "./art";
const key = "hari.voyage.1";
const badges = [
  ["Straw Hat", "Tap the HARI logo three times.", "hat", 1],
  ["Grand Explorer", "Open each project’s case study.", "project", 7],
  ["Bounty Hunter", "Read all three CVE posters.", "cve", 3],
  ["Checkmate", "Solve the chess puzzle.", "chess", 1],
  ["Rally Master", "Return ten shots in a row.", "rally", 1],
  ["Polyglot", "Uncover the Japanese note.", "note", 1],
  ["Night Traveller", "Reach the last station.", "night", 1],
  ["Curious Mind", "Explore every skill.", "skill", 23],
  ["Full Voyage", "Collect every other stamp.", "all", 8],
] as const;
function counts(marks: Set<string>) {
  const points = badges.map(([, , tag, n]) =>
    Array.from({ length: n }, (_, i) =>
      Number(marks.has(n === 1 ? tag : tag + i)),
    ).reduce((a, b) => a + b, 0),
  );
  points[8] = points.filter((v, i) => v === badges[i][3]).length;
  return points;
}
export function collected() {
  try {
    const marks = new Set<string>(
      JSON.parse(localStorage.getItem(key) ?? "[]"),
    );
    return counts(marks).flatMap((v, i) => (v === badges[i][3] ? [i] : []));
  } catch {
    return [];
  }
}
export const symbols = [
  "M6 23Q7 4 20 6T34 23M6 23Q-3 32 20 32T34 23Q20 28 6 23M7 18Q20 22 33 18",
  "M4 20A16 16 0 1 0 36 20A16 16 0 1 0 4 20M13 27L17 17L28 12L23 23ZM17 17L23 23",
  "M12 26L8 23V13L15 6H25L32 13V23L28 26V33H12ZM15 16V19M25 16V19M17 33V28M23 33V28",
  "M12 34H29M14 29H26L30 15L25 12L20 18L15 12L10 15ZM20 4V13M16 8H24",
  "M7 6L30 12L32 23L25 30L14 29ZM7 6L25 30M7 6L32 23M14 29L30 12M18 30Q30 42 35 26L32 23",
  "M6 9H23M15 5V9M21 10Q17 21 6 25M10 14L19 22M19 34L27 14L35 34M22 28H32",
  "M29 29A16 16 0 1 1 14 6Q7 30 29 29ZM25 11H35M30 6V16",
  "M20 3V37M3 20H37M8 8L32 32M8 32L32 8M12 20A8 8 0 1 0 28 20A8 8 0 1 0 12 20",
  "M4 26H36L30 33H11ZM18 5V23H7ZM22 10V23H32ZM4 37Q12 34 20 37T36 37",
];
function Seal({ index }: { index: number }) {
  return (
    <svg
      aria-hidden="true"
      className="seal"
      viewBox="-6 -6 52 52"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="20" cy="20" r="24" strokeDasharray="1 4" />
      <path d={symbols[index]} />
    </svg>
  );
}
// A small print of the visitor's own journal, in the same ink as the wordmark.
export function JourneyPrint() {
  const [earned, set] = useState<number[]>([]);
  useEffect(() => {
    function read() {
      set(collected());
    }
    read();
    window.addEventListener("hari:stamped", read);
    return () => window.removeEventListener("hari:stamped", read);
  }, []);
  return (
    <svg
      className="journey-print"
      viewBox="0 0 300 70"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        className="return-line"
        d="M5 56C42 50 42 6 73 14C109 21 57 53 63 26S156 59 204 48Q270 26 295 49"
        strokeWidth="1.7"
        strokeDasharray="4 6"
      />
      {earned.slice(-3).map((id, i) => (
        <g
          key={id}
          transform={
            "translate(" +
            (104 + i * 59) +
            " " +
            [9, 23, 13][i] +
            ") rotate(" +
            [-16, 9, -8][i] +
            " 20 20)"
          }
        >
          <g
            className="impression"
            style={{ animationDelay: 0.15 + i * 0.13 + "s" }}
          >
            <circle
              cx="20"
              cy="20"
              r="25"
              fill="var(--paper)"
              strokeWidth="2.2"
            />
            <circle
              cx="20"
              cy="20"
              r="21.5"
              strokeWidth="1.5"
              strokeDasharray="1 4"
            />
            <path d={symbols[id]} strokeWidth="2.6" />
          </g>
        </g>
      ))}
    </svg>
  );
}
export function Collection() {
  const [points, score] = useState<number[]>([]),
    [notice, setNotice] = useState(-1),
    [origin, open] = useState<DOMRect | null>(null);
  useEffect(() => {
    let marks = new Set<string>(),
      timer = 0,
      waiting = -1;
    try {
      marks = new Set(JSON.parse(localStorage.getItem(key) ?? "[]"));
    } catch {}
    let progress = counts(marks);
    score(progress);
    function announce() {
      if (waiting < 0 || document.querySelector("dialog[open]")) return;
      window.dispatchEvent(new Event("hari:stamped"));
      setNotice(waiting);
      waiting = -1;
      tick("stamp");
      clearTimeout(timer);
      timer = window.setTimeout(() => setNotice(-1), 3400);
    }
    function mark(event: Event) {
      const value = (event as CustomEvent<string>).detail;
      if (marks.has(value)) return;
      marks.add(value);
      const next = counts(marks);
      for (let i = 0; i < next.length; i++)
        if (next[i] === badges[i][3] && next[i] !== progress[i]) waiting = i;
      progress = next;
      score(next);
      try {
        localStorage.setItem(key, JSON.stringify([...marks]));
      } catch {}
      announce();
    }
    window.addEventListener("hari:discover", mark);
    document.addEventListener("close", announce, true);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("hari:discover", mark);
      document.removeEventListener("close", announce, true);
    };
  }, []);
  if (!points.length) return null;
  return (
    <>
      <button
        className={"collection" + (notice >= 0 ? " earned" : "")}
        aria-label="Open stamp collection"
        onClick={(e) => {
          setNotice(-1);
          open(e.currentTarget.getBoundingClientRect());
        }}
      >
        {notice < 0 ? (
          <Hat />
        ) : (
          <>
            <Seal index={notice} />
            <span role="status">
              Stamp collected<strong>{badges[notice][0]}</strong>
            </span>
          </>
        )}
      </button>
      {origin && (
        <Sheet
          origin={origin}
          title="Stamp collection"
          close={() => open(null)}
        >
          <small>
            Travel journal · {points[8] + Number(points[8] === 8)} of 9
          </small>
          <h2>My stamps</h2>
          <div className="stamp-track" aria-hidden="true">
            {badges.map(([name, , , count], i) => (
              <i key={name} data-filled={points[i] === count} />
            ))}
          </div>
          <ul className="stamps">
            {badges.map(([name, hint, , n], i) => (
              <li key={name} data-earned={points[i] === n}>
                <Seal index={i} />
                <div>
                  <strong>{name}</strong>{" "}
                  {n > 1 && (
                    <small>
                      {points[i]}/{n}
                    </small>
                  )}
                  <p>{hint}</p>
                </div>
              </li>
            ))}
          </ul>
          <button
            className="pill stamp-print"
            onClick={() => {
              open(null);
              window.dispatchEvent(
                new CustomEvent("hari:desk", { detail: "print" }),
              );
            }}
          >
            Add stamps to my postcard ↗
          </button>
        </Sheet>
      )}
    </>
  );
}
