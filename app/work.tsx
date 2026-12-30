import { memo, useEffect, useState, type CSSProperties } from "react";
import { Arrow } from "./art";
import { Stage } from "./scroll";
import { Explanation } from "./diagrams";
const projects = [
  ["TerraShield", "Early warnings for invasive species."],
  ["RoadVision", "Automatic number plate detection and recognition."],
  ["Seal", "Detecting and tracking fish underwater."],
  ["Faber", "A shared design canvas for working together."],
  ["VisionSpace", "AI interior redesign from a room photo."],
  ["Reclaim", "Bringing local scrap shops online."],
  ["Mantis", "My first mobile app, a voice-guided object finder."],
];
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
  useEffect(() => show(-1), [index]);
  const item = projects[index];
  return (
    <>
      <div className="wheel" style={{ "--turn": index } as CSSProperties}>
        <Dial />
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
                onClick={() => show(shown === i ? -1 : i)}
                onBlur={() => show(-1)}
                aria-label={"Explore " + name}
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
          <h3>{item[0]}</h3>
          <p>{item[1]}</p>
        </div>
        <a
          className="pill"
          target="_blank"
          rel="noreferrer"
          href={
            "https://github.com/Harih2007/" + (index === 6 ? "MANTIS" : item[0])
          }
        >
          View <Arrow />
        </a>
      </div>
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
