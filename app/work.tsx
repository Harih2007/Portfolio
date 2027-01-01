import { FileLink, fileLink } from "./files";
import { record } from "./events";
import { Pal } from "./pal";
import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import { Arrow } from "./art";
import { Stage } from "./scroll";
import { Explanation } from "./diagrams";
import { Sheet, tick } from "./studio";
export const projects = [
  [
    "TerraShield",
    "Early warnings for invasive species.",
    "https://terra-shield-self.vercel.app",
  ],
  [
    "RoadVision",
    "Automatic number plate detection and recognition.",
    "https://road-vision-ten.vercel.app",
  ],
  [
    "Seal",
    "Detecting and tracking fish underwater.",
    "https://seal-sigma-sepia.vercel.app",
  ],
  [
    "Faber",
    "A shared design canvas for working together.",
    "https://faber-kohl.vercel.app",
  ],
  ["VisionSpace", "AI interior redesign from a room photo."],
  [
    "Reclaim",
    "Bringing local scrap shops online.",
    "https://reclaim-navy-sigma.vercel.app",
  ],
  [
    "Mantis",
    "My first mobile app, a voice-guided object finder.",
    "https://mantis-blush.vercel.app",
  ],
] as const;
const tints = [
  "#83b858",
  "#ff7348",
  "#38b4d8",
  "#ab8aff",
  "#cc9b69",
  "#b4cf44",
  "#9ad957",
];
function preview(index: number) {
  return index === 4
    ? "/assets/visionspace.webp"
    : "/previews/" + projects[index][0].toLowerCase() + ".svg";
}
export const categories = [
  ["AI", "Web"],
  ["AI", "Web"],
  ["AI", "Web"],
  ["Web", "Design"],
  ["AI", "Design"],
  ["Web"],
  ["AI", "Mobile"],
];
const notes = [
  [
    "Which sightings need attention?",
    "A photo of an unfamiliar plant is a clue. Its location and what’s growing around it give the sighting context.",
    "A geo-tagged photo goes through species identification. Vegetation data adds environmental context, and previous sightings help trace how the species spreads.",
    "Gemini Vision · Leaflet.js · Agent memory",
    "Hindsight Hackathon 2026 · Participant.",
  ],
  [
    "Can a camera read the plate and flag an unusual result?",
    "A plate can occupy a tiny part of a traffic frame. Reading it starts with separating that area from the rest of the road.",
    "YOLO locates the plate. The recognition step reads the characters and checks Indian registration formats and signs of character manipulation.",
    "YOLOv8 · Computer vision · ANPR",
    "Top 5 at Cyberthon ’26.",
  ],
  [
    "Is that the same fish?",
    "A fish appears in many frames as it swims past a camera. Tracking connects those individual sightings.",
    "YOLO detects the fish. ByteTrack links detections across frames. Optional species classification can be cross-checked with occurrence records from OBIS.",
    "YOLOv8 · ByteTrack · OBIS",
    "",
  ],
  [
    "What happens when a designer loses their connection?",
    "A shared canvas needs to let people keep working through a network interruption. When they reconnect, both sets of edits matter.",
    "Faber merges offline edits with live changes. Each designer has their own undo history, so a correction can stay local to the person who made it.",
    "Shared canvas · Offline editing · Per-user undo",
    "Web Development Track Prize · Special Mention at Clash of Commits, VIT Chennai.",
  ],
  [
    "How would this room look in a different light?",
    "A photo is a useful starting point for trying out a new interior. Sometimes a change in lighting is all you want to explore.",
    "Depth and segmentation describe the space. Try changing the lighting, style or an individual object, then explore the result in a 3D workspace.",
    "Three.js · Image generation · Segmentation",
    "",
  ],
  [
    "Where can I take the scrap I have at home?",
    "A pile of scrap and a shop willing to take it can be just a few streets apart. Finding that shop is the first problem.",
    "Choose a material, look up nearby shops on the map and compare offers. Reclaim keeps listings, shops and receipts in the browser.",
    "Local discovery · Scrap listings",
    "",
  ],
  [
    "Where did I leave my bag?",
    "My first mobile app started with a simple question. How can someone find an object without needing to keep looking at a screen?",
    "A voice request names the object. The camera feeds an on-device detector, and spoken directions guide the person towards the item.",
    "JavaScript · YOLOv8n · ONNX Runtime · Web Speech API",
    "",
  ],
];
const repo = (i: number) =>
  "https://github.com/Harih2007/" + (i === 6 ? "MANTIS" : projects[i][0]);

const flows = [
  ["Geo-tagged photo", "Species identification", "Map & alerts"],
  ["Traffic frame", "Plate detection", "Character checks"],
  ["Camera frames", "Fish detection", "Track over time"],
  ["Shared canvas", "Offline edits", "Merge changes"],
  ["Room photo", "Depth & masks", "Redesign"],
  ["Scrap material", "Local listings", "Find a shop"],
  ["Voice request", "Camera detection", "Spoken directions"],
];
const walkthroughs = [
  [
    "Start with a field photo and its location.",
    "Identify the species and look at the surrounding vegetation.",
    "Put the sighting on the map alongside earlier reports to see where it might be spreading.",
  ],
  [
    "Start with a single frame from the road camera.",
    "Find the plate in the frame and read its characters.",
    "Check the reading against Indian registration formats and flag unusual characters.",
  ],
  [
    "Follow a fish as it swims through successive video frames.",
    "Locate individual fish in each frame.",
    "Link the detections to follow the same fish over time.",
  ],
  [
    "Two designers work on one canvas.",
    "One designer loses their connection and continues editing offline.",
    "Merge the edits when the connection returns. Each designer can still undo their own changes.",
  ],
  [
    "Choose a room photo and the part you want to change.",
    "Estimate depth and isolate objects so changes can target a particular area.",
    "Explore the new lighting, furniture or layout in the 3D workspace.",
  ],
  [
    "Start with the material you want to sell.",
    "Browse local listings for a nearby option.",
    "Identify a shop to take the scrap to.",
  ],
  [
    "Ask the app to find a bag.",
    "Scan the scene with the phone camera. The detector runs on the device.",
    "Listen for a spoken direction towards the bag.",
  ],
];
// Components involved at each of the three illustrated steps.
const architecture = [
  ["Browser · EXIF", "Next.js · Gemini", "Supabase · Leaflet"],
  ["FastAPI · OpenCV", "YOLOv8 · OCR", "Plate rules · SQLite"],
  ["OpenCV · video", "YOLO · Fishial", "ByteTrack · CSV"],
  ["React · canvas", "Yjs · IndexedDB", "Node.js · WebSocket"],
  ["Room image", "Depth · segmentation", "Generation · Three.js"],
  ["JavaScript · form", "Browser storage", "Leaflet · map"],
  ["Web Speech API", "ONNX · YOLOv8n", "Speech synthesis"],
];
const takeaways = [
  [
    "Context changes the meaning of a sighting.",
    "Pair the species name with a location so the next sighting can be compared with it.",
  ],
  [
    "A plate is only a small part of the frame.",
    "Keep locating the plate separate from reading it. A format check can then flag a reading for review.",
  ],
  [
    "Counting every detection can count one fish many times.",
    "Link detections across frames before treating a sighting as a new individual.",
  ],
  [
    "Offline edits can arrive after another designer has changed the canvas.",
    "A shared canvas still needs a personal undo history.",
  ],
  [
    "Changing an object can affect the rest of the room.",
    "Use depth for the room’s geometry and masks to isolate the part being edited.",
  ],
  [
    "A seller needs a shop that’s both relevant and nearby.",
    "Start with the material someone has, then narrow the search to local shops.",
  ],
  [
    "A visual result alone leaves the user looking at their phone.",
    "Close the loop with a spoken direction that helps the person find the object.",
  ],
];
function ProjectLinks({
  index,
  compact = false,
}: {
  index: number;
  compact?: boolean;
}) {
  const [name, , url] = projects[index];
  return (
    <div className={compact ? "wheel-links" : "study-links"}>
      {url && (
        <a
          className="pill"
          href={url}
          target="_blank"
          rel="noreferrer"
          aria-label={"Visit site for " + name}
        >
          Visit site <Arrow />
        </a>
      )}
      <a
        className={url ? "pill source-link" : "pill"}
        href={repo(index)}
        target="_blank"
        rel="noreferrer"
        aria-label={name + " on GitHub"}
        title={name + " on GitHub"}
      >
        {compact && url ? (
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />
          </svg>
        ) : (
          <>
            GitHub <Arrow />
          </>
        )}
      </a>
    </div>
  );
}
const stacks = [
  ["Typescript", "React", "Supabase", "Sql"],
  ["Python", "Yolo", "Opencv"],
  ["Python", "Yolo", "Opencv"],
  ["React", "Tailwindcss", "Nodedotjs", "Docker"],
  ["Python", "React", "Threedotjs", "Opencv"],
  ["Javascript"],
  ["Javascript", "Yolo"],
];
// Two layers of original line art demonstrate the input and output, separate from the product screenshot.
const sketches = [
  [
    "M0 80L160 119L285 25L440 72M147 0L122 185M254 0L319 185M227 131Q181 125 178 75Q225 74 227 131ZM228 132Q216 56 273 52Q278 110 228 132Z",
    "M224 142C134 39 292 0 277 83Q272 111 224 142ZM211 83A16 16 0 1 0 243 83A16 16 0 1 0 211 83M230 145C295 92 338 191 370 67",
  ],
  [
    "M72 135L85 78L121 34H319L355 78L368 135ZM85 78H355M106 98H149V114H106ZM291 98H334V114H291ZM178 107H262V130H178ZM90 135V152H122V135M318 135V152H350V135",
    "M159 108V92H185M255 92H281V108M159 128V144H185M255 144H281V128M176 118H263M284 92L349 40H395",
  ],
  [
    "M0 30Q55 0 110 30T220 30T330 30T440 30M180 99Q225 39 303 99Q225 155 180 99L142 130V66ZM268 94h2",
    "M11 136Q50 68 126 116M105 92L126 116L96 120M131 55H312V142H131ZM322 68H384M322 83H361",
  ],
  [
    "M72 33H366V151H72ZM72 58H366M90 45H95M106 45H111M128 76H226V130H128ZM265 81L301 123H254Z",
    "M94 89L110 136L119 115L138 109ZM259 105L266 155L278 133L302 131ZM226 75H320V140H226Z",
  ],
  [
    "M22 0L130 47H324L418 0M130 47V132L22 185M324 47V132L418 185M130 132H324M170 59H240V106H170ZM205 59V106",
    "M152 126V106Q152 99 165 99H277Q290 99 290 106V126M140 127H302V148H140ZM154 148V157M286 148V157M335 139V83M313 83L322 57H348L357 83ZM317 139H353",
  ],
  [
    "M70 103L139 66L209 103L139 140ZM70 103V123L139 160L209 123V103M139 140V160M252 70H299V146H252ZM252 88H299M252 128H299M320 65H360V140H320Z",
    "M203 67Q257 6 321 47L309 27M321 47L296 54M316 81L333 54H386L403 81ZM324 81V135H396V81M350 135V100H371V135",
  ],
  [
    "M20 128H416M187 127V68Q187 58 202 58H250Q265 58 265 68V127ZM209 58V42H240V58M200 88H252V112H200ZM66 90V39H143V90ZM80 90V128M127 90V128",
    "M171 30H280V143H171ZM315 69Q339 87 315 105M330 52Q375 86 330 122M346 38Q410 86 346 136M132 158L220 112M195 110L220 112L207 135",
  ],
];
function Compare({ index }: { index: number }) {
  const [split, move] = useState(52);
  const [base, change] = sketches[index];
  return (
    <figure className="compare">
      <figcaption>
        Before &amp; after <small>Illustration</small>
      </figcaption>
      <div className="compare-art">
        {[false, true].map((after) => (
          <svg
            key={String(after)}
            viewBox="0 0 440 185"
            aria-hidden="true"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
            fill="none"
            style={
              after ? { clipPath: "inset(0 0 0 " + split + "%)" } : undefined
            }
          >
            <path d={base} opacity={after ? 0.4 : 1} />
            {after && <path d={change} stroke="#bf622e" strokeWidth="4" />}
          </svg>
        ))}
        <i style={{ left: split + "%" }} />
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          aria-label="Compare input and output illustrations"
          onChange={(e) => {
            move(+e.target.value);
            tick("pencil");
          }}
        />
      </div>
      <div className="compare-labels">
        <span>{flows[index][0]}</span>
        <span>{flows[index][2]}</span>
      </div>
    </figure>
  );
}
function Study({ index }: { index: number }) {
  const [title, summary] = projects[index],
    [question, problem, method, tools, outcome] = notes[index];
  const [step, pick] = useState(0);
  const captions = walkthroughs[index];
  useEffect(() => {
    record("project" + index);
  }, [index]);
  return (
    <article
      className="case"
      key={title}
      style={{ "--tint": tints[index] } as CSSProperties}
    >
      <h2 aria-live="polite">{title}</h2>
      <p>{summary}</p>
      <ProjectLinks index={index} />
      <a
        className="full-link"
        aria-label={"Open " + title + " preview at full size"}
        href={preview(index)}
        target="_blank"
        rel="noreferrer"
      >
        <img
          className="full-shot"
          src={preview(index)}
          alt={title + " interface preview"}
          decoding="async"
        />
      </a>
      <div className="study-copy">
        <small>Problem</small>
        <h3>{question}</h3>
        <p>{problem}</p>
      </div>
      <div className="study-copy">
        <small>Approach</small>
        <p>{method}</p>
        <div className="stack">
          {stacks[index].map((s) => (
            <img key={s} alt={s} title={s} src={"/assets/" + s + ".svg"} />
          ))}
          <span>{tools}</span>
        </div>
      </div>
      <div className="study-flow" data-step={step + 1}>
        <div className={"shot show replay " + (index === 6 ? "vertical" : "")}>
          <Explanation i={index} />
        </div>
        <div>
          <small>System flow · 0{step + 1} / 03</small>
          <ol>
            {flows[index].map((name, j) => (
              <li key={name}>
                <button
                  aria-pressed={j === step}
                  onClick={() => {
                    pick(j);
                    tick();
                  }}
                >
                  {name}
                  <span className="system-detail">
                    {architecture[index][j]}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <p key={step} aria-live="polite">
            {captions[step]}
          </p>
        </div>
      </div>
      <Compare index={index} />
      <div className="study-notes">
        <div>
          <small>Challenge</small>
          <p>{takeaways[index][0]}</p>
        </div>
        <div>
          <small>Takeaway</small>
          <p>{takeaways[index][1]}</p>
        </div>
      </div>
      {outcome && <em>{outcome}</em>}
    </article>
  );
}
export function CaseStudy({
  index,
  origin,
  close,
}: {
  index: number;
  origin: DOMRect;
  close: () => void;
}) {
  const [current, set] = useState(index);
  const start = useRef<[number, number] | null>(null),
    view = useRef<HTMLDivElement>(null);
  function turn(dir: number) {
    set((n) => (n + dir + projects.length) % projects.length);
    tick("paper");
    view.current?.closest("dialog")?.scrollTo({ top: 0, behavior: "instant" });
  }
  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      if (
        e.metaKey ||
        e.altKey ||
        e.ctrlKey ||
        (e.target as Element)?.matches("input,textarea")
      )
        return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        turn(e.key === "ArrowLeft" ? -1 : 1);
      }
    };
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, []);
  return (
    <Sheet
      origin={origin}
      title={projects[current][0] + " case study"}
      close={close}
    >
      <div
        className="study"
        ref={view}
        onTouchStart={(e) => {
          const t = e.touches[0];
          start.current =
            e.touches.length === 1 &&
            !(e.target as Element).closest("input,.compare")
              ? [t.clientX, t.clientY]
              : null;
        }}
        onTouchEnd={(e) => {
          if (!start.current) return;
          const [x, y] = start.current,
            t = e.changedTouches[0],
            dx = t.clientX - x;
          if (Math.abs(dx) > 64 && Math.abs(dx) > 2 * Math.abs(t.clientY - y))
            turn(dx > 0 ? -1 : 1);
          start.current = null;
        }}
      >
        <div className="study-nav">
          <button onClick={() => turn(-1)}>Prev</button>
          <small>0{current + 1} / 07</small>
          <button onClick={() => turn(1)}>Next</button>
          <FileLink hash={fileLink("project", projects[current][0])} />
        </div>
        <Study key={current} index={current} />
        <button className="next-case" onClick={() => turn(1)}>
          Next project · {projects[(current + 1) % 7][0]} <Arrow />
        </button>
      </div>
    </Sheet>
  );
}
const Dial = memo(function Dial() {
  return (
    <>
      <div className="dial" aria-hidden="true">
        <svg className="ticks" viewBox="0 0 1000 1000">
          {Array.from({ length: 168 }, (_, i) => (
            <path
              key={i}
              transform={"rotate(" + (i * 360) / 168 + " 500 500)"}
              d={
                i % 24 === 0
                  ? "M500 14V47"
                  : i % 4 === 0
                    ? "M500 18V35"
                    : "M500 20V28"
              }
              stroke={i % 24 === 0 ? "currentColor" : "var(--muted)"}
              strokeWidth={i % 24 === 0 ? 2.6 : 1.4}
            />
          ))}
          {projects.map(([name], i) => (
            <text
              key={name}
              x="500"
              y="69"
              textAnchor="middle"
              transform={"rotate(" + (i * 360) / 7 + " 500 500)"}
              fill="currentColor"
              fontSize="16"
              fontFamily="var(--display)"
            >
              {name}
            </text>
          ))}
        </svg>
      </div>
      <svg
        className="arc"
        viewBox="0 0 1000 500"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M1 499 A499 498 0 0 1 999 499"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="none"
          strokeDasharray="5 7"
        />
        {[0, 1].map((i) => (
          <circle key={i} cx={i ? 999 : 1} cy="499" r="5" fill="currentColor" />
        ))}
      </svg>
    </>
  );
});
function Wheel({ index }: { index: number }) {
  const [shown, show] = useState(-1);
  const [origin, open] = useState<DOMRect | null>(null);
  const wheel = useRef<HTMLDivElement>(null);
  const prev = useRef(index);
  const pointer = useRef("");
  useEffect(() => {
    const el = wheel.current!;
    const clear = () => {
      if (el.classList.contains("intent")) el.classList.remove("intent");
    };
    window.addEventListener("scroll", clear, { passive: true });
    return () => window.removeEventListener("scroll", clear);
  }, []);
  useEffect(() => {
    show(-1);
    if (prev.current === index) return;
    prev.current = index;
    if (!wheel.current?.classList.contains("in-view")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tick();
      return;
    }
    const clicks = [0, 105, 300].map((delay) =>
      window.setTimeout(() => tick(), delay),
    );
    return () => clicks.forEach(clearTimeout);
  }, [index]);
  function expand() {
    const shot = wheel.current?.querySelector(".active .shot");
    if (shot) {
      show(-1);
      open(shot.getBoundingClientRect());
    }
  }
  const item = projects[index];
  return (
    <>
      <div
        ref={wheel}
        className="wheel"
        style={{ "--turn": index, "--tint": tints[index] } as CSSProperties}
      >
        <Dial />
        <div className="work-light" key={item[0]} aria-hidden="true" />
        <Pal pose="peek" />
        <span className="dial-note" aria-hidden="true" key={"note" + index}>
          {
            [
              "In the field",
              "On the road",
              "Underwater",
              "On the canvas",
              "Inside the room",
              "In the neighbourhood",
              "My first app",
            ][index]
          }
        </span>
        <i key={index} className="ratchet" aria-hidden="true" />
        {projects.map(([name], i) => {
          const distance = ((i - index + 10) % 7) - 3;
          const active = distance === 0,
            near = Math.abs(distance) === 1;
          return (
            <div
              key={name}
              className={
                "spoke " +
                (i === 6 ? "phone-shot " : "") +
                (active ? "active" : near ? "near" : "far")
              }
              style={
                { "--offset": distance, "--tint": tints[i] } as CSSProperties
              }
              inert={!active}
            >
              <button
                className={"shot " + (active && shown === i ? "show" : "")}
                onPointerDown={(e) => {
                  pointer.current = e.pointerType;
                }}
                onPointerMove={(e) => {
                  if (
                    active &&
                    e.pointerType === "mouse" &&
                    (e.movementX || e.movementY)
                  )
                    wheel.current?.classList.add("intent");
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") {
                    wheel.current?.classList.remove("intent");
                    show(-1);
                  }
                }}
                onClick={(e) => {
                  if (
                    e.detail === 0 ||
                    pointer.current === "mouse" ||
                    shown === i
                  )
                    expand();
                  else {
                    show(i);
                    tick("paper");
                  }
                }}
                onBlur={() => show(-1)}
                aria-label={
                  (shown === i ? "Open case study for " : "Explore ") + name
                }
                aria-pressed={active ? shown === i : undefined}
              >
                <span className="device" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <img
                  src={preview(i)}
                  loading={active || near ? "eager" : "lazy"}
                  decoding="async"
                  alt={name + " interface preview"}
                />
                <span className="hint">
                  <span className="touch-hint">How it works</span>
                  <span className="desktop-hint">Case study</span> +
                </span>
                {active && <Explanation i={i} />}
                {shown === i && <span className="tap-study">Case study +</span>}
              </button>
              <span className="neighbour">{name}</span>
            </div>
          );
        })}
      </div>
      <div className="caption" key={index} aria-live="polite">
        <h3>
          <button
            onClick={expand}
            aria-label={"Read case study for " + item[0]}
          >
            {item[0]}
            <sup>＋</sup>
          </button>
        </h3>
        <ProjectLinks index={index} compact />
        <p>{item[1]}</p>
      </div>
      {origin && (
        <CaseStudy origin={origin} index={index} close={() => open(null)} />
      )}
    </>
  );
}
export default function Work() {
  return (
    <Stage id="work" count={projects.length} title="Projects">
      {(index) => <Wheel index={index} />}
    </Stage>
  );
}
