import { FileLink, fileLink } from "./files";
import { record } from "./events";
import { Pal } from "./pal";
import {
  lazy,
  Suspense,
  memo,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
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
  [
    "VisionSpace",
    "Room palettes, photo comparison and 3D layouts.",
    "https://visionspace-zeta.vercel.app",
  ],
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
  return "/previews/" + projects[index][0].toLowerCase() + ".svg";
}
export const categories = [
  ["AI", "Web"],
  ["AI", "Web"],
  ["AI", "Web"],
  ["Web", "Design"],
  ["Web", "Design"],
  ["Web"],
  ["AI", "Mobile"],
];
// Label the capabilities of the linked edition independently from the full project.
export const editions = [
  [
    "Preview",
    "The web interface is available to explore. Species identification needs a configured service.",
  ],
  [
    "Preview",
    "Explore the dashboard. Processing new footage requires the recognition service.",
  ],
  [
    "Preview",
    "Explore the video workflow. New tracking runs require the inference service.",
  ],
  [
    "Open app",
    "Try the canvas in your browser. A live room needs a sync server.",
  ],
  [
    "Open studio",
    "Use palettes and 3D layouts in your browser. Image generation is unavailable in this edition.",
  ],
  ["Open app", "Listings and receipts are stored in this browser."],
  [
    "Web app",
    "Object search uses the camera. Voice input also needs microphone access.",
  ],
] as const;
const notes = [
  [
    "Which sightings need attention?",
    "A plant photo can tell you what someone saw. To investigate a possible spread, you also need to know where it grew and what people saw there before.",
    "I built TerraShield around a map of reports. The photo and location stay together as the report moves through species identification, vegetation analysis and comparison with previous sightings.",
    "Gemini Vision · Leaflet · Hindsight",
    "Hindsight Hackathon 2026 · Participant.",
  ],
  [
    "Can I trust the plate reading?",
    "A camera can capture a whole road while a number plate occupies just a few pixels. Even a well-framed crop can leave a character ambiguous.",
    "I split RoadVision into three steps. YOLO locates the plate, OCR reads the crop and a separate check flags unusual characters or registration formats for review.",
    "YOLOv8 · OpenCV · OCR",
    "Top 5 at Cyberthon ’26.",
  ],
  [
    "Is that the same fish?",
    "A fish swimming across a camera can appear in dozens of frames. Counting each box would count that fish again every time.",
    "I used YOLO to detect fish and ByteTrack to connect sightings across frames. A track gives me something I can follow through the footage. Species identification is a separate step.",
    "YOLOv8 · ByteTrack · OBIS",
    "",
  ],
  [
    "Whose edit does Undo reverse?",
    "Imagine two people editing a board. I go offline, you move a shape, and I come back and press Undo. Your shape should stay where you put it.",
    "Faber saves changes locally in IndexedDB and uses Yjs to merge them on reconnect. The undo history tracks local edits, so two people can share a canvas and still undo their own work.",
    "Yjs · IndexedDB · WebSockets",
    "Web Development Track Prize · Special Mention at Clash of Commits, VIT Chennai.",
  ],
  [
    "Would I paint a whole wall that color?",
    "A swatch looks different when it fills a room. I wanted a way to carry a color from a reference photo into a layout I could actually change.",
    "I built a browser studio where you can compare photos, adjust wall and floor colors, move furniture and save a layout locally. These controls work independently of the image generation model.",
    "React · Three.js · Browser storage",
    "",
  ],
  [
    "Who nearby takes this material?",
    "Getting rid of a stack of newspapers and selling an old appliance are different jobs. Both start with a local scrap shop.",
    "I designed Reclaim around what the seller has. Pick a material to find a nearby shop, or make a listing and compare offers for a larger item.",
    "JavaScript · Leaflet · Browser storage",
    "",
  ],
  [
    "Where did I leave my bag?",
    "For my first mobile app, I wanted someone to be able to ask for an object and keep their eyes on the room.",
    "I connected voice input to an on-device detector. The camera looks for the requested object, then the app turns its position in the frame into a spoken direction.",
    "JavaScript · YOLOv8n · ONNX Runtime · Web Speech API",
    "",
  ],
] as const;
export const repo = (i: number) =>
  "https://github.com/Harih2007/" + (i === 6 ? "MANTIS" : projects[i][0]);

const flows = [
  ["Geo-tagged photo", "Species identification", "Map & alerts"],
  ["Traffic frame", "Plate detection", "Character checks"],
  ["Camera frames", "Fish detection", "Track over time"],
  ["Shared canvas", "Offline edits", "Merge changes"],
  ["Compare photos", "Choose colors", "Arrange furniture"],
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
    "Slide between a photo of your room and a reference interior.",
    "Edit the palette and choose finishes for the walls and floor.",
    "Arrange the furniture in a sample room and export the 3D scene.",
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
  ["Local photo", "Color controls", "Three.js · GLB"],
  ["JavaScript · form", "Browser storage", "Leaflet · map"],
  ["Web Speech API", "ONNX · YOLOv8n", "Speech synthesis"],
];
const takeaways = [
  [
    "One photo can be misidentified.",
    "I keep the report attached to its location so the next observation can be checked against it.",
  ],
  [
    "A plausible string can still be a misread.",
    "A format check tells me which readings to inspect. It can’t establish who owns a vehicle.",
  ],
  [
    "A fish can disappear behind another one.",
    "I treat the track as a link between observations. A new track alone doesn’t prove a new fish arrived.",
  ],
  [
    "People can move the same object while disconnected.",
    "A merge resolves the board state. Faber also flags conflicting moves so the people editing can see what happened.",
  ],
  [
    "The model needs resources the browser edition doesn’t have.",
    "Separating layout editing from generation keeps the room useful even with the model offline.",
  ],
  [
    "The closest shop may not buy the material on offer.",
    "I start with the material and use distance to narrow down the options.",
  ],
  [
    "A bounding box still asks someone to look at the screen.",
    "The useful part of a detection is the next instruction, like “on your left”.",
  ],
] as const;
// Keep the printed UI still. Two offset ink impressions move behind its edges.
function PrintEdge({ portrait }: { portrait: boolean }) {
  const contour = portrait
    ? "M25 -6 Q84 -3 152 -7 C190 -9 187 20 186 46 C180 125 197 252 186 303 Q184 328 158 327 Q92 323 27 327 C-5 328 -9 308 -7 270 C-1 198 -16 99 -6 25 Q-4 -7 25 -6Z"
    : "M9 -10 C108 2 165 -8 264 -5 S419 -1 488 -9 Q519 -14 560 -7 C585 -5 576 40 580 74 Q589 148 577 228 C572 275 591 334 548 329 C456 316 377 333 273 325 S88 332 11 327 Q-12 326 -8 293 C-1 229 -25 163 -10 77 Q-6 52 -8 15 Q-10 -11 9 -10Z";
  return (
    <svg
      aria-hidden="true"
      className="print-edge"
      viewBox={portrait ? "0 0 180 320" : "0 0 569 320"}
      preserveAspectRatio="none"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path className="print-wash" d={contour} />
      <path className="print-keyline" d={contour} />
      <path className="print-streak" d={contour} pathLength="100" />
    </svg>
  );
}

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
          aria-label={editions[index][0] + " · " + name}
        >
          {compact && index === 4 ? "Studio" : editions[index][0]} <Arrow />
        </a>
      )}
      {name === "Mantis" && (
        <a
          className="pill apk-link"
          href="/downloads/Mantis-1.1.apk"
          download="Mantis-1.1.apk"
          aria-label="Download Mantis APK for Android"
          title="Download Mantis APK for Android"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round"
            strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
          </svg>
          {compact ? <><span>Download </span>APK</> : "Download APK"}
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
  ["Javascript", "React", "Threedotjs"],
  ["Javascript"],
  ["Javascript", "Yolo"],
];
// Keep the illustrated controls out of the initial scroll bundle.
const Experiment = lazy(() => import("./experiments"));
function Study({ index }: { index: number }) {
  const [title, summary] = projects[index],
    [question, problem, method, tools, outcome] = notes[index];
  const [step, pick] = useState(0);
  const [interactive, showSketch] = useState(false);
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
      <div className="edition-note">{editions[index][1]}</div>
      <div className="study-mode" role="group" aria-label="Project preview">
        <button aria-pressed={!interactive} onClick={() => showSketch(false)}>
          Interface
        </button>
        <button aria-pressed={interactive} onClick={() => showSketch(true)}>
          Try the sketch
          <svg
            aria-hidden="true"
            viewBox="0 0 30 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 6L24 1L28 5L13 15L4 16ZM22 3L25 6M9 7L13 14M3 20Q11 18 26 20L19 22" />
          </svg>
        </button>
      </div>
      <div className="study-preview" key={interactive ? "sketch" : "preview"}>
        {interactive ? (
          <Suspense
            fallback={
              <div className="experiment-loading" role="status">
                Opening the sketch…
              </div>
            }
          >
            <Experiment index={index} />
          </Suspense>
        ) : (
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
        )}
      </div>
      <div className="study-copy">
        <small>Why I built it</small>
        <h3>{question}</h3>
        <p>{problem}</p>
      </div>
      <div className="study-copy">
        <small>Inside the build</small>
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
      <div className="study-notes">
        <div>
          <small>Challenge</small>
          <p>{takeaways[index][0]}</p>
        </div>
        <div>
          <small>What matters here</small>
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
        (e.target as Element)?.closest("input,textarea,[data-tool]")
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
            !(e.target as Element).closest("input,[data-tool]")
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
// One compound path per line weight. Keep the fixed rings off the rotating layer.
const marks = ["", "", ""];
for (let i = 0; i < 168; i++) {
  const a = (i * 2 * Math.PI) / 168;
  const grade = i % 24 === 0 ? 2 : i % 4 === 0 ? 1 : 0;
  const point = (r: number) =>
    (500 + r * Math.sin(a)).toFixed(2) +
    " " +
    (500 - r * Math.cos(a)).toFixed(2);
  marks[grade] +=
    "M" + point([480, 482, 486][grade]) + "L" + point([472, 465, 453][grade]);
}
const Dial = memo(function Dial() {
  return (
    <>
      <div className="dial" aria-hidden="true">
        <svg
          className="rims"
          viewBox="0 0 1000 1000"
          fill="none"
          stroke="var(--line)"
        >
          <circle cx="500" cy="500" r="490" />
          <circle cx="500" cy="500" r="485" strokeDasharray="1 5" />
          <circle cx="500" cy="500" r="414" strokeDasharray="9 8" />
        </svg>
        <svg className="ticks" viewBox="0 0 1000 1000">
          <path
            d={marks[0] + marks[1]}
            stroke="var(--muted)"
            strokeWidth={1.4}
          />
          <path d={marks[2]} stroke="currentColor" strokeWidth={2.6} />
          {projects.map(([name], i) => (
            <g key={name}>
              <circle
                cx="500"
                cy="24"
                r="5"
                fill="var(--paper)"
                stroke="currentColor"
                strokeWidth="2"
                transform={"rotate(" + (i * 360) / 7 + " 500 500)"}
              />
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
            </g>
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
    const direction = Math.sign(index - prev.current);
    prev.current = index;
    if (!wheel.current?.classList.contains("in-view")) return;
    tick("wood", direction * 0.23);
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
        <svg
          key={index}
          className="ratchet"
          aria-hidden="true"
          viewBox="0 0 30 42"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        >
          <path d="M4 14a11 11 0 1 1 22 0L15 38Z" fill="var(--paper)" />
          <circle cx="15" cy="14" r="5" fill="var(--tint)" />
        </svg>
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
              {active && <PrintEdge portrait={i === 6} />}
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
