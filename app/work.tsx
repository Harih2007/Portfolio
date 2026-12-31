import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import { Arrow } from "./art";
import { Stage } from "./scroll";
import { Explanation } from "./diagrams";
import { Sheet, tick } from "./studio";
export const projects = [
  ["TerraShield", "Early warnings for invasive species."],
  ["RoadVision", "Automatic number plate detection and recognition."],
  ["Seal", "Detecting and tracking fish underwater."],
  ["Faber", "A shared design canvas for working together."],
  ["VisionSpace", "AI interior redesign from a room photo."],
  ["Reclaim", "Bringing local scrap shops online."],
  ["Mantis", "My first mobile app, a voice-guided object finder."],
];
const notes = [
  [
    "Which sightings need attention?",
    "A photo of an unfamiliar plant is a clue. Its location and what’s growing around it give the sighting context.",
    "A geo-tagged photo goes through species identification. Vegetation data adds environmental context, and previous sightings help trace how the species spreads.",
    "Gemini Vision · Leaflet.js · Agent memory",
    "Live alerts and map statistics at Hindsight Hackathon.",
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
    "The flow starts with the material someone wants to sell. Reclaim brings local scrap shops online so people can find a nearby option.",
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
export function CaseStudy({
  index,
  origin,
  close,
}: {
  index: number;
  origin: DOMRect;
  close: () => void;
}) {
  const [title, summary] = projects[index];
  const [question, problem, method, tools, outcome] = notes[index];
  const [diagram, toggle] = useState(false);
  return (
    <Sheet title={title + " case study"} origin={origin} close={close}>
      <article className="case">
        <small>Project 0{index + 1} / 07</small>
        <h2>{title}</h2>
        <p>{summary}</p>
        <div className="case-layout">
          <div className="case-art">
            <button
              aria-label={diagram ? "Show screenshot" : "Play diagram"}
              className={
                "shot replay " +
                (index === 6 ? "vertical " : "") +
                (diagram ? "show" : "")
              }
              onClick={() => toggle(!diagram)}
            >
              <img
                src={"/assets/" + title.toLowerCase() + ".webp"}
                alt={title + " interface"}
              />
              {diagram && <Explanation i={index} />}
            </button>
            <button className="switch-art" onClick={() => toggle(!diagram)}>
              {diagram ? "View screenshot" : "Play diagram"} ↺
            </button>
          </div>
          <div>
            <h3>{question}</h3>
            <p>{problem}</p>
            <p>{method}</p>
            <small>{tools}</small>
            {outcome && <em>{outcome}</em>}
            <a
              className="pill"
              href={repo(index)}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <Arrow />
            </a>
          </div>
        </div>
      </article>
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
  useEffect(() => {
    show(-1);
    if (prev.current === index) return;
    prev.current = index;
    if (!wheel.current?.classList.contains("in-view")) return;
    const clicks = [0, 88, 201, 365].map((delay) =>
      window.setTimeout(() => tick(), delay),
    );
    return () => clicks.forEach(clearTimeout);
  }, [index]);
  function expand() {
    const shot = wheel.current?.querySelector(".active .shot");
    if (shot) open(shot.getBoundingClientRect());
  }
  const item = projects[index];
  return (
    <>
      <div
        ref={wheel}
        className="wheel"
        style={{ "--turn": index } as CSSProperties}
      >
        <Dial />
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
              style={{ "--offset": distance } as CSSProperties}
              inert={!active}
            >
              <button
                className={"shot " + (active && shown === i ? "show" : "")}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") show(-1);
                }}
                onClick={(e) => {
                  if (
                    e.detail === 0 ||
                    matchMedia("(hover:hover)").matches ||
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
                <img
                  src={"/assets/" + name.toLowerCase() + ".webp"}
                  loading={i < 2 || i === 6 ? "eager" : "lazy"}
                  decoding="async"
                  alt={name + " screenshot"}
                />
                <span className="hint">Explore +</span>
                {active && <Explanation i={i} />}
              </button>
              <span className="neighbour">{name}</span>
            </div>
          );
        })}
      </div>
      <div className="caption" key={index} aria-live="polite">
        <div>
          <h3>
            <button
              onClick={expand}
              aria-label={"Read case study for " + item[0]}
            >
              {item[0]}
              <sup>＋</sup>
            </button>
          </h3>
          <p>{item[1]}</p>
        </div>
        <a className="pill" target="_blank" rel="noreferrer" href={repo(index)}>
          View <Arrow />
        </a>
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
