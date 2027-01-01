import { useState, type ReactNode } from "react";
import { sound } from "./foley";

const ink = "currentColor",
  paper = "var(--paper)",
  tint = "var(--tint)";
function Drawing({ children }: { children: ReactNode }) {
  return (
    <svg
      className="experiment-art"
      viewBox="0 0 480 202"
      fill="none"
      stroke={ink}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}
function Choices({
  items,
  active,
  set,
}: {
  items: string[];
  active: number;
  set: (n: number) => void;
}) {
  return (
    <div className="choices">
      {items.map((item, i) => (
        <button
          type="button"
          key={item}
          aria-pressed={i === active}
          onClick={() => {
            if (active !== i) {
              sound("switch");
              set(i);
            }
          }}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
function Slider({
  label,
  position,
  move,
}: {
  label: string;
  position: number;
  move: (v: number) => void;
}) {
  return (
    <input
      type="range"
      aria-label={label}
      min={0}
      max={100}
      value={position}
      onChange={(event) => {
        move(+event.target.value);
        sound("pencil");
      }}
    />
  );
}
function Caption({ children }: { children: ReactNode }) {
  return (
    <p role="status" aria-atomic="true">
      {children}
    </p>
  );
}
function Sightings() {
  const [layer, set] = useState(0);
  return (
    <>
      <Drawing>
        <g opacity=".24" strokeWidth="1.3">
          {Array.from({ length: 6 }, (_, i) => (
            <path
              key={i}
              transform={"translate(" + -i * 11 + " " + i * 14 + ")"}
              d="M-4 54Q35 20 68 33T144 3Q165 -15 196 0M341 217C263 144 393 135 364 80S399 28 488 10"
            />
          ))}
          <path d="M0 179L204 22L328 52L443 0M12 0L192 146L408 202M286 0L227 68L330 202" />
        </g>
        <path
          d="M120 -4C163 64 226 47 207 108S214 157 300 210"
          strokeWidth="14"
          opacity=".28"
          stroke="#5a9dc0"
        />
        <path
          className="wash"
          opacity={layer === 1 ? 0.56 : 0.09}
          fill={tint}
          stroke="none"
          d="M313 3C408 40 422 96 348 133S234 178 235 110S270 59 280 24Q293 -2 313 3Z"
        />
        {layer === 2 && (
          <path
            className="trace"
            d="M99 148Q206 104 258 126T367 68Q330 33 295 78"
            strokeDasharray="6 7"
          />
        )}
        {[
          [295, 78],
          [367, 68],
          [258, 126],
          [99, 148],
        ].map(([x, y], i) => (
          <g
            key={i}
            className="wash"
            opacity={!i || layer === 2 ? 1 : 0}
            transform={"translate(" + x + " " + y + ")"}
          >
            <ellipse rx="18" ry="5" fill={ink} opacity=".13" stroke="none" />
            <path d="M0 0C-56 -50 53 -52 0 0Z" fill={i ? paper : tint} />
            <circle cy="-22" r="5" fill={ink} />
          </g>
        ))}
        <g transform="translate(48 44) rotate(-14)">
          <rect x="-9" y="-12" width="82" height="80" rx="3" fill={paper} />
          <path d="M2 -1H62V52H2Z" strokeWidth="1.4" />
          <path d="M14 39Q11 8 52 7Q51 43 14 39Z" fill={tint} />
          <path d="M8 45L44 15M25 31V22M32 25H41" />
        </g>
      </Drawing>
      <Choices
        items={["Photo", "Habitat", "History"]}
        active={layer}
        set={set}
      />
      <Caption>
        {
          [
            "The pin marks where the sample photo was taken.",
            "The shaded area adds the surrounding vegetation.",
            "Earlier pins give the new sighting a geographic context.",
          ][layer]
        }
      </Caption>
    </>
  );
}
function Plate() {
  const [scan, move] = useState(15);
  const focus = Math.min(1, scan / 72);
  const zoom = 1 + 1.9 * focus;
  return (
    <>
      <Drawing>
        <g
          transform={
            "translate(240 " +
            (131 - 27 * focus) +
            ") scale(" +
            zoom +
            ") translate(-240 -131)"
          }
        >
          <path
            opacity=".24"
            d="M0 136H480M0 202L147 110M480 202L333 110M53 46V136M438 74V136M44 46H64V70H44Z"
          />
          <rect fill={ink} x="118" y="134" width="38" height="44" rx="6" />
          <rect fill={ink} x="324" y="134" width="38" height="44" rx="6" />
          <path
            d="M108 154V98L129 77L153 32Q156 21 171 21H309Q324 21 327 32L351 77L372 98V154Z"
            fill={paper}
          />
          <path d="M148 77L170 34H310L332 77Z" fill={ink} fillOpacity=".1" />
          <path
            d="M118 99L177 104L188 117H137ZM362 99L303 104L292 117H343Z"
            fill={tint}
          />
          <rect
            x="190"
            y="116"
            width="100"
            height="27"
            rx="2"
            strokeWidth="1.3"
            fill={paper}
          />
          <text
            x="240"
            y="135"
            textAnchor="middle"
            stroke="none"
            fill={ink}
            fontFamily="monospace"
            fontSize="15"
            letterSpacing="1.7"
          >
            SAMPLE
          </text>
          <path
            d="M179 119V106H195M285 106H301V119M179 141V154H195M285 154H301V141"
            stroke={tint}
            opacity={Math.min(1, scan / 40)}
            strokeWidth="2"
          />
          <path
            d={"M" + (180 + scan * 1.2) + " 107v47"}
            stroke={tint}
            strokeWidth="1.5"
          />
        </g>
      </Drawing>
      <Slider
        label="Zoom from the road to the plate"
        position={scan}
        move={move}
      />
      <Caption>
        {scan < 36
          ? "Drag to isolate the plate from the traffic frame."
          : scan < 85
            ? "The corners mark the region passed to the reader."
            : "“SAMPLE” is legible, but it isn’t a registration. Flag it for review."}
      </Caption>
    </>
  );
}
function Tracking() {
  const [frame, set] = useState(37);
  const fishX = 68 + frame * 3.42;
  const fishY = (t: number) => 113 - 36 * Math.sin((t * Math.PI) / 73);
  return (
    <>
      <Drawing>
        <path
          d="M0 27Q30 11 60 27T120 27T180 27T240 27T300 27T360 27T420 27T480 27V202H0Z"
          stroke="none"
          fill={tint}
          opacity=".12"
        />
        <path
          d="M38 212q15 -18 3 -50m6 22 12 -24M411 213q-22 -15 -16 -47m0 16 -14 -12"
          opacity=".38"
        />
        <path
          d="M68 113Q140 40 244 89T410 146"
          opacity=".18"
          strokeDasharray="4 6"
        />
        <polyline
          points={Array.from(
            { length: frame + 1 },
            (_, i) => 68 + i * 3.42 + "," + fishY(i),
          ).join(" ")}
          stroke={tint}
          strokeWidth="4"
        />
        {[false, true].map((active) => (
          <g
            key={String(active)}
            transform={
              "translate(" +
              (active ? fishX : 480 - fishX) +
              " " +
              (active ? fishY(frame) : 134 + 12 * Math.cos(frame / 22)) +
              ") scale(" +
              (active ? 1 : -0.74) +
              " .93)"
            }
          >
            <path
              d="M-24 0L-41 -15V15L-24 0Q9 -32 42 0Q9 32 -24 0Z"
              fill={active ? tint : paper}
            />
            <path
              d="M14 -12Q6 0 14 12M-2 -5L-12 3L-1 5M24 -3h1"
              strokeWidth="3"
            />
            {active && (
              <rect
                x="-49"
                y="-25"
                width="98"
                height="50"
                strokeWidth="1.6"
                rx="5"
              />
            )}
          </g>
        ))}
      </Drawing>
      <Slider
        label="Scrub through the fish crossing"
        position={frame}
        move={set}
      />
      <Caption>
        {frame < 40
          ? "Slide through the scene to follow the blue fish."
          : frame < 63
            ? "The fish cross. Keep the same track attached to the blue fish."
            : "The path connects sightings of one fish across the frames."}
      </Caption>
    </>
  );
}
function Canvas() {
  const [online, connect] = useState(false);
  const [edit, draw] = useState(true);
  return (
    <>
      <Drawing>
        {[0, 1].map((i) => (
          <g key={i} transform={"translate(" + (i ? 269 : 21) + " 26)"}>
            <rect width="190" height="151" rx="5" fill={paper} />
            <path d="M0 25H190M12 12h1m9 0h1m9 0h1" />
            <path
              strokeWidth="1"
              opacity=".2"
              strokeDasharray="3 5"
              d="M95 25V151M0 89H190"
            />
            <circle
              className="wash"
              cx="73"
              cy="86"
              r="34"
              fill={tint}
              opacity={edit && (!i || online) ? 1 : 0}
            />
            <path
              className="wash"
              opacity={i || online ? 1 : 0}
              d="M116 50L151 117H81Z"
              fill="#f4b362"
              fillOpacity=".87"
            />
            <path
              d="M0 0L6 23L11 14L22 11Z"
              transform={i ? "translate(146 113)" : "translate(87 102)"}
              fill={i ? "#f4b362" : tint}
            />
          </g>
        ))}
        <path
          d="M218 96H262"
          strokeDasharray="4 5"
          className={online ? "trace" : ""}
        />
        {!online && <path d="M233 88L247 104M233 104L247 88" strokeWidth="4" />}
      </Drawing>
      <div className="choices">
        <button
          type="button"
          onClick={() => {
            connect(!online);
            sound("switch");
          }}
        >
          {online ? "Go offline" : "Reconnect"}
        </button>
        <button
          type="button"
          onClick={() => {
            draw(!edit);
            sound("pencil");
          }}
        >
          {edit ? "Undo circle" : "Draw circle"}
        </button>
      </div>
      <Caption>
        {!online
          ? "Your canvas is on the left. Reconnect to merge both sketches."
          : edit
            ? "Both edits are visible. Try undoing just your circle."
            : "Undo removes your circle and keeps the other designer’s triangle."}
      </Caption>
    </>
  );
}
const palettes = [
  ["#e9d8bd", "#b79776", "#7a8969"],
  ["#d4e5e5", "#c6baa3", "#426777"],
  ["#dfb099", "#a46956", "#f0d39f"],
];
function Interior() {
  const [style, set] = useState(0);
  const [wall, floor, seat] = palettes[style];
  return (
    <>
      <Drawing>
        <g stroke="#3b3029" strokeWidth="2">
          <path fill={wall} d="M0 0H480V202H0Z" />
          <path fill={floor} d="M0 202L105 128H375L480 202Z" />
          <path
            d="M105 0V128M375 0V128M78 202L154 128M400 202L317 128M163 202L206 128M294 202L258 128"
            opacity=".38"
          />
          <path fill="#fffae5" d="M140 18H246V93H140Z" />
          <path d="M193 18V93M140 62H246" />
          <path
            fill="white"
            opacity=".36"
            d="M148 93H242L350 176H193Z"
            stroke="none"
          />
          <ellipse
            fill="#f7eee0"
            cx="249"
            cy="167"
            rx="134"
            ry="21"
            strokeWidth="1.4"
          />
          <path d="M130 157V163M300 157V163" strokeWidth="6" />
          <rect x="127" y="92" rx="14" width="177" height="55" fill={seat} />
          <rect x="119" y="126" rx="8" width="194" height="30" fill={seat} />
          <path d="M216 93V135M120 136H312" opacity=".5" />
          <path
            d="M333 151H368M351 151V47M328 63L338 31H364L375 63Z"
            fill="#fff0c7"
          />
          <rect
            x="145"
            y="101"
            rx="5"
            width="34"
            height="29"
            transform="rotate(-11 145 101)"
            fill="#f8e5ca"
          />
          <rect
            x="270"
            y="102"
            rx="4"
            width="28"
            height="28"
            transform="rotate(12 270 102)"
            fill={floor}
          />
        </g>
      </Drawing>
      <Choices items={["Sage", "Coast", "Clay"]} active={style} set={set} />
      <Caption>
        {
          [
            "Oak tones and a sage sofa against a warm wall.",
            "Cool walls and a deep blue sofa keep the floor light.",
            "Terracotta walls pick up the red tones of the floor.",
          ][style]
        }
      </Caption>
    </>
  );
}
function Shops() {
  const [material, set] = useState(0);
  const routes = [
    "M97 116H174V62H302",
    "M97 116H245V149H384",
    "M97 116H174V168H220",
  ];
  return (
    <>
      <Drawing>
        <g opacity=".22" strokeWidth="15">
          <path d="M0 62H480M0 116H245V149H480M174 0V202M302 0V202M97 0V202M382 0V202M174 168H220M245 0V116" />
        </g>
        <path
          d={routes[material]}
          stroke={ink}
          strokeWidth="4"
          strokeDasharray="4 9"
          className="trace"
        />
        <circle cx="97" cy="116" r="10" fill={tint} />
        {[
          [302, 62],
          [384, 149],
          [220, 168],
        ].map(([x, y], i) => (
          <g
            className="wash"
            key={i}
            opacity={material === i ? 1 : 0.38}
            transform={"translate(" + x + " " + y + ")"}
          >
            <path d="M-25 0H25V-38H-25Z" fill={paper} />
            <path
              d="M-31 -24L-24 -44H24L31 -24Q24 -17 16 -24Q8 -17 0 -24Q-8 -17 -16 -24Q-24 -17 -31 -24Z"
              fill={i === material ? tint : paper}
            />
            <path d="M-7 0V-15H7V0M-14 -43L-16 -24M14 -43L16 -24M0 -42V-24" />
          </g>
        ))}
      </Drawing>
      <Choices
        items={["Paper", "Metal", "Glass"]}
        active={material}
        set={set}
      />
      <Caption>
        {
          [
            "The shop to the north takes paper in this sample map.",
            "Follow the longer route east for metal.",
            "The highlighted shop south of the junction takes glass.",
          ][material]
        }
      </Caption>
    </>
  );
}
function Objects() {
  const [item, set] = useState(0);
  return (
    <>
      <Drawing>
        <path
          d="M19 150H461M45 150V175M435 150V175M20 84V22H90M390 22H460V84"
          opacity=".4"
        />
        <path d="M70 150V71Q70 60 86 60H136Q152 60 152 71V150ZM94 60V47H128V60M80 99H142V138H80ZM80 111H141" />
        <path d="M210 96H264V137Q264 150 250 150H223Q210 150 210 137ZM264 102Q298 104 276 123L264 126M233 86Q224 80 232 73T231 59" />
        <path d="M337 111H405V122H337ZM328 123H398V135H328ZM336 136H411V150H336Z" />
        <g
          className="seeker"
          style={{
            transform: [
              "translate(111px,98px) scale(1,1.1)",
              "translate(245px,123px) scale(.9,.65)",
              "translate(369px,131px) scale(.98,.48)",
            ][item],
          }}
        >
          <rect
            x="-52"
            y="-55"
            width="104"
            height="110"
            rx="7"
            fill={tint}
            fillOpacity=".23"
            stroke={tint}
            strokeWidth="4"
          />
        </g>
      </Drawing>
      <Choices
        items={["Find bag", "Find cup", "Find books"]}
        active={item}
        set={set}
      />
      <Caption>
        {
          [
            "“Your bag is on the left, on the table.”",
            "“The cup is straight ahead.”",
            "“The books are stacked on the right.”",
          ][item]
        }
      </Caption>
    </>
  );
}
const tools = [Sightings, Plate, Tracking, Canvas, Interior, Shops, Objects];
const prompts = [
  "Trace a sighting",
  "Read a plate",
  "Follow one fish",
  "Merge two drawings",
  "Recolor the room",
  "Match a material",
  "Find an object",
];
export default function Experiment({ index }: { index: number }) {
  const Example = tools[index];
  return (
    <fieldset className="experiment" data-tool="">
      <legend>{prompts[index]}</legend>
      <small>Interactive sketch · Sample scene</small>
      <Example />
    </fieldset>
  );
}
