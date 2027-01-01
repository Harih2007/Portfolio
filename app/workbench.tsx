import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type CSSProperties,
} from "react";
import { chapters, desk, artwork } from "./guide";
import { brim, band, glyphs } from "./identity";
import { tick } from "./studio";
import { clamp } from "./scroll";

const details = [
  "Four vector letters flex around a fixed baseline. Two layers of the portrait let the head turn separately.",
  "The cards follow the same radius as the dotted arc. A counter-rotation keeps each screenshot upright.",
  "Each poster pivots around its peg. Its position in the stack sets its angle.",
  "Each new logo sits a little farther from the centre. The same coordinates draw the dotted spiral.",
  "The drawn route and the walking figure follow the same curve between the events.",
  "A cut edge, a dotted sheet and a photo form three separate layers of paper.",
  "Matching points on the two silhouettes carry the roof, body and nose from steam to electric.",
  "Each illustration appears twice, as a small sketch and as an expanded panel.",
  "The plane follows the same curve that draws its dotted trail.",
];
function Draft({ finished = false }: { finished?: boolean }) {
  return (
    <svg
      className="draft"
      viewBox="0 0 600 290"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
    >
      {!finished && (
        <g opacity=".45" strokeDasharray="4 5">
          <path d="M0 93H600M0 241H600M36 35V270M190 35V270M358 35V270M510 35V270M565 35V270M269 2V278" />
          <circle cx="269" cy="79" r="63" />
          <path d="M8 245Q180 169 294 250T594 240" />
        </g>
      )}
      <g
        transform="translate(35 93) scale(.495)"
        strokeWidth="3"
        fill={finished ? "currentColor" : "none"}
        fillRule="evenodd"
      >
        {glyphs.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g
        transform="translate(187 27) rotate(9 75 44)"
        stroke={finished ? "#312516" : "currentColor"}
        strokeWidth={finished ? 3.6 : 1.5}
      >
        <path d={brim} fill={finished ? "#f6c76a" : "none"} />
        <path d={band} fill={finished ? "#c75637" : "none"} />
        <path
          d="M43 26l8-11m-2 12 9-13M43 18l13 9M27 61q51 28 98-2M92 16l12 13"
          strokeWidth="1.5"
        />
        {!finished && (
          <path
            strokeDasharray="3 4"
            d="M-24 42H180M73 -18V112M5 2L142 84M142 2L5 84"
          />
        )}
      </g>
      {!finished && (
        <g
          fill="currentColor"
          stroke="none"
          fontSize="11"
          fontFamily="monospace"
        >
          <text x="38" y="84">
            CAP HEIGHT
          </text>
          <text x="406" y="260">
            BASELINE
          </text>
        </g>
      )}
    </svg>
  );
}
export function Blueprint() {
  const [split, move] = useState(55),
    [feature, set] = useState(0);
  const layers = ["Lettering", "Paper", "Motion", "Sound"];
  return (
    <article className="making">
      <small>Colophon · Behind the page</small>
      <h2>Under the ink</h2>
      <div className="proof" style={{ "--cut": split + "%" } as CSSProperties}>
        <Draft />
        <div>
          <Draft finished />
        </div>
        <i />
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          onChange={(e) => {
            move(+e.target.value);
            tick("pencil");
          }}
          aria-label="Compare construction lines with finished lettering"
        />
      </div>
      <div className="proof-ends">
        <span>Construction</span>
        <span>Finished lettering</span>
      </div>
      <div className="layer-tabs">
        {layers.map((layer, i) => (
          <button
            key={layer}
            aria-pressed={feature === i}
            onClick={() => {
              set(i);
              tick("paper");
            }}
          >
            {layer}
          </button>
        ))}
      </div>
      <div key={feature} className="layer-sample" aria-live="polite">
        <strong>{["Aa  G V", "✎", "↝", "♪"][feature]}</strong>
        <p>
          {
            [
              "Clash Display gives the headings their weight. Caveat carries the handwritten notes. The four letters of HARI are drawn as individual SVG paths.",
              "The binding, paper grain, folds and shadows sit on separate layers. The rough edge of the notebook comes from a cutout drawn point by point.",
              "The last poster breaks into flecks of ink. They follow the paper plane into the Hackathons heading. Farther down the page, the railway curls into the skills spiral.",
              "The site opens quietly. Turn on the speaker in the header to hear the wheel click, the stamp hit paper and the paired clacks of the train crossing a rail joint.",
            ][feature]
          }
        </p>
      </div>
    </article>
  );
}
// Section-specific pencil studies use the same landmarks as the finished art.
const studies = [
  ["", "", ""],
  [
    "Arc + baseline",
    "M72 247A228 207 0 0 1 528 247M72 247H528M300 247V40M300 247L119 140M300 247L481 140",
    "M208 50H392V156H208ZM75 111H165V166H75ZM437 111H527V166H437Z",
  ],
  [
    "Pivot + rotation",
    "M74 15Q300 65 526 15M300 41A195 195 0 0 0 93 169M300 41L203 245",
    "M225 42H377V249H225ZM243 97H359V188H243ZM241 65H361M248 211H354M258 229H344",
  ],
  [
    "Spiral + radius",
    "M300 144Q307 114 334 136T312 187C222 210 222 78 298 77C419 73 418 239 313 239C147 239 171 21 295 23C441 23 468 174 407 247",
    "M300 144L407 247M298 77L300 144L222 187",
  ],
  [
    "Path + waypoints",
    "M186 29C186 60 411 60 411 89S186 119 186 149S411 179 411 209S186 239 186 269",
    "M55 19H157V40H55ZM442 79H544V100H442ZM55 139H157V160H55ZM442 199H544V220H442ZM55 259H157V280H55Z",
  ],
  [
    "Binding + cut line",
    "M130 33V253M290 40V250M209 48L227 207M108 127H491",
    "M112 21H489V246L435 251L395 247L344 254L331 250L293 253L218 248L178 252L112 249ZM149 82L250 64L271 196L170 210ZM312 66H442M312 103H465M312 123H451M312 143H457M312 163H409",
  ],
  [
    "Steam + express",
    "M48 218H560M48 226H560M106 215V76H187V114H341V49H377V114H426Q476 114 476 166V215ZM63 75H204M331 47H387",
    "M55 211V121Q55 110 64 110H382Q425 110 489 159L531 187Q549 210 512 211ZM59 179H488M296 111V211M370 113L401 150H470",
  ],
  [
    "Collapsed + expanded",
    "M60 42V247M540 42V247M156 42V247M252 42V247M348 42V247M444 42V247",
    "M60 42H540V247H60ZM120 42V247M180 42V247M420 42V247M480 42V247M203 72H328M203 90H287M205 108H395V220H205Z",
  ],
  [
    "Flight path",
    "M33 229C176 12 155 264 282 177S165 34 226 128S427 44 487 63",
    "M406 57L546 29L473 124L456 80L422 104L437 72ZM437 72L546 29L456 80L422 104",
  ],
];
function Construction({ index }: { index: number }) {
  if (!index) return <Draft />;
  const [label, path, art] = studies[index];
  return (
    <svg
      className="draft construction"
      viewBox="0 0 600 290"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path
        d="M8 40H592M8 248H592M60 7V276M540 7V276M300 7V276"
        opacity=".28"
        strokeDasharray="4 6"
      />
      {index === 2 &&
        [-14, 12].map((angle) => (
          <path
            key={angle}
            d={art}
            transform={"rotate(" + angle + " 300 41)"}
            opacity=".35"
          />
        ))}
      <path d={path} strokeDasharray="5 5" stroke="#b76139" strokeWidth="2" />
      <path d={art} strokeLinejoin="round" strokeWidth="2.2" />
      {index === 3 &&
        [
          [334, 136],
          [312, 187],
          [298, 77],
          [313, 239],
          [295, 23],
          [407, 247],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="14" fill="var(--paper)" />
        ))}
      <text
        x="555"
        y="278"
        fill="currentColor"
        fontFamily="monospace"
        fontSize="13"
        stroke="none"
        textAnchor="end"
      >
        {label}
      </text>
    </svg>
  );
}
export function Corner({ active }: { active: number }) {
  const layer = useRef<HTMLDivElement>(null),
    drag = useRef({ x: 0, y: 0, moved: false }),
    [locked, hold] = useState(false);
  function reveal(p: number) {
    const el = layer.current!;
    el.style.setProperty("--fold", String(p));
    el.style.clipPath =
      "polygon(100% 100%," +
      (100 - 222 * p) +
      "% 100%,100% " +
      (100 - 222 * p) +
      "%)";
  }
  function restore() {
    layer.current!.classList.remove("dragging");
    reveal(0);
    hold(false);
  }
  useEffect(() => {
    if (!locked) return;
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") restore();
    };
    const underlying = document.querySelectorAll<HTMLElement>(
      "body > main,body > header,body > .progress,body > .collection,body > .skip-main",
    );
    underlying.forEach((el) => (el.inert = true));
    layer.current?.querySelector("button")?.focus({ preventScroll: true });
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("keydown", escape);
      underlying.forEach((el) => (el.inert = false));
      if (!document.querySelector("dialog[open]"))
        document
          .querySelector<HTMLButtonElement>(".peel")
          ?.focus({ preventScroll: true });
    };
  }, [locked]);
  function move(e: PointerEvent<HTMLButtonElement>) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const { x, y } = drag.current;
    const amount = Math.max(0, x - e.clientX) + Math.max(0, y - e.clientY);
    if (amount < 5 && !drag.current.moved) return;
    drag.current.moved = true;
    reveal(clamp(amount / (Math.min(innerWidth, innerHeight) * 0.78)));
  }
  return (
    <>
      <div
        ref={layer}
        aria-hidden={!locked}
        className={"underside" + (locked ? " pinned" : "")}
      >
        <div className="blueprint-grid">
          <small>
            0{active + 1} / {chapters[active][1]} · Construction
          </small>
          <Construction index={artwork[active]} />
          <p>{details[artwork[active]]}</p>
          {locked && (
            <div className="layer-tabs">
              <button
                onClick={() => {
                  restore();
                  desk("making");
                }}
              >
                Explore the colophon
              </button>
              <button onClick={restore}>Fold back</button>
            </div>
          )}
        </div>
        <i className="fold-shadow" />
      </div>
      <button
        className="peel"
        data-tool=""
        aria-expanded={locked}
        aria-label={locked ? "Fold back" : "Peel back the page"}
        title="Drag or tap to peel back the page"
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          drag.current = { x: e.clientX, y: e.clientY, moved: false };
          e.currentTarget.setPointerCapture(e.pointerId);
          if (!locked) layer.current!.classList.add("dragging");
        }}
        onPointerMove={(e) => {
          if (!locked) move(e);
        }}
        onPointerCancel={restore}
        onPointerUp={() => {
          layer.current!.classList.remove("dragging");
          if (drag.current.moved) {
            restore();
            tick("paper");
          }
        }}
        onClick={(e) => {
          if (e.detail && drag.current.moved) return;
          if (locked) restore();
          else {
            reveal(1);
            hold(true);
          }
          tick("paper");
        }}
      >
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path fill="var(--line)" d="M0 64Q14 49 64 0V64Z" />
          <path
            d="M0 64Q21 56 12 12Q52 19 64 0Q32 32 0 64Z"
            stroke="currentColor"
            strokeWidth=".85"
            fill="var(--paper)"
          />
          <path
            d="M26 33L20 20L33 26M20 20L35 35"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.8"
          />
        </svg>
      </button>
    </>
  );
}
export function Lens({ active, close }: { active: number; close: () => void }) {
  const ref = useRef<HTMLDivElement>(null),
    glass = useRef<HTMLButtonElement>(null),
    spot = useRef<HTMLDivElement>(null);
  const pos = useRef([0, 0]);
  function point(x: number, y: number) {
    const node = ref.current;
    if (!node) return;
    const r = Math.min(126, innerWidth * 0.33);
    x = Math.max(r, Math.min(innerWidth - r, x));
    y = Math.max(r, Math.min(innerHeight - r, y));
    pos.current = [x, y];
    node.style.setProperty("--x", x + "px");
    node.style.setProperty("--y", y + "px");
  }
  function find() {
    const box = spot.current!.getBoundingClientRect();
    point(box.x + box.width / 2, box.y + box.height / 2);
    tick("pencil");
  }
  useEffect(() => {
    function move(e: globalThis.PointerEvent) {
      if (
        e.pointerType === "mouse" &&
        !(e.target as Element).closest("button:not(.glass),dialog,header")
      )
        point(e.clientX, e.clientY);
    }
    function keys(e: KeyboardEvent) {
      if (document.querySelector("dialog[open]")) return;
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.target !== glass.current || !e.key.startsWith("Arrow")) return;
      e.preventDefault();
      const [x, y] = pos.current;
      point(
        x + ({ ArrowRight: 22, ArrowLeft: -22 }[e.key] ?? 0),
        y + ({ ArrowDown: 22, ArrowUp: -22 }[e.key] ?? 0),
      );
    }
    point(innerWidth * 0.48, innerHeight * 0.48);
    glass.current?.focus({ preventScroll: true });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("keydown", keys, true);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("keydown", keys, true);
    };
  }, [close]);
  return (
    <div
      className="lens-mode"
      ref={ref}
      style={{ "--side": active % 2 ? "28%" : "72%" } as CSSProperties}
    >
      <div className="ink-spot" ref={spot} aria-hidden="true">
        ✧
      </div>
      <div className="ink-note">
        <article key={active}>
          <small>
            {chapters[active][1]} · 0{active + 1}
          </small>
          {chapters[active][2]}
        </article>
      </div>
      <button
        className="glass"
        data-tool=""
        ref={glass}
        aria-label="Drag to reveal ink or move with arrow keys"
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            point(e.clientX, e.clientY);
        }}
        onClick={(e) => {
          if (e.detail === 0) find();
        }}
      />
      <div className="lens-tools" data-tool="">
        <button onClick={find}>Reveal note</button>
        <button onClick={close}>Close lens ×</button>
      </div>
    </div>
  );
}
