import { useState, useRef, useEffect, type PointerEvent } from "react";
import { record } from "./events";
import { tick } from "./studio";

const puzzles = [
  {
    piece: "queen",
    symbol: "♕",
    from: 22,
    target: 14,
    black: 7,
    white: 21,
    pawns: [] as number[],
    hint: "Look for a checking square protected by your king.",
    answer:
      "Qg7# · The king protects the queen on g7. Every escape is covered.",
  },
  {
    piece: "rook",
    symbol: "♖",
    from: 56,
    target: 0,
    black: 6,
    white: 60,
    pawns: [13, 14, 15],
    hint: "Black’s own pawns block the king’s escape. Look along the back rank.",
    answer:
      "Ra8# · The rook covers the back rank and the three pawns box the king in.",
  },
];
function Chess() {
  const [move, set] = useState(-1);
  const [round, play] = useState(0);
  const [hint, reveal] = useState(false);
  const [focus, select] = useState(puzzles[0].from);
  const game = puzzles[round];
  const solved = move === game.target;
  function tryMove(i: number) {
    if (solved) return;
    tick("chess");
    if (i === game.target) record("chess");
    set(i === game.from ? -1 : i);
  }
  function reset(next: number) {
    play(next);
    select(puzzles[next].from);
    reveal(false);
    set(-1);
  }
  return (
    <div className="game puzzle">
      <p aria-live="polite">
        {solved
          ? game.answer
          : hint
            ? game.hint
            : move < 0
              ? "White to play. Find mate in one with the " + game.piece + "."
              : "No mate on " + square(move) + ". Try another square."}
      </p>
      <div
        className="board"
        role="group"
        aria-label="Choose a destination square"
      >
        {Array.from({ length: 64 }, (_, i) => {
          const active = i === (solved ? game.target : game.from);
          const pawn = game.pawns.includes(i);
          const piece =
            i === game.black
              ? "♚"
              : i === game.white
                ? "♔"
                : pawn
                  ? "♟"
                  : active
                    ? game.symbol
                    : "";
          return (
            <button
              key={i}
              tabIndex={i === focus ? 0 : -1}
              onFocus={() => select(i)}
              onKeyDown={(e) => {
                const next = (
                  {
                    ArrowUp: i - 8,
                    ArrowDown: i + 8,
                    ArrowLeft: i % 8 ? i - 1 : i,
                    ArrowRight: i % 8 === 7 ? i : i + 1,
                  } as Record<string, number>
                )[e.key];
                if (next === undefined) return;
                e.preventDefault();
                (
                  e.currentTarget.parentElement?.children[next] as
                    | HTMLElement
                    | undefined
                )?.focus();
              }}
              aria-label={
                square(i) +
                (i === game.black
                  ? " black king"
                  : i === game.white
                    ? " white king"
                    : pawn
                      ? " black pawn"
                      : active
                        ? " white " + game.piece
                        : "")
              }
              onClick={() => {
                reveal(false);
                tryMove(i);
              }}
              className={[
                (i + Math.floor(i / 8)) % 2 ? "black" : "",
                active ? "queen" : "",
                i === move && !solved ? "miss" : "",
              ].join(" ")}
            >
              {i % 8 === 0 && <i>{8 - i / 8}</i>}
              {piece}
              {i > 55 && <b>{"abcdefgh"[i % 8]}</b>}
            </button>
          );
        })}
      </div>
      <div className="puzzle-tools">
        <button className="game-link" onClick={() => reset(round)}>
          Reset ↺
        </button>
        {!solved && (
          <button className="game-link" onClick={() => reveal(!hint)}>
            {hint ? "Hide hint" : "Hint"}
          </button>
        )}
        <button className="game-link" onClick={() => reset(1 - round)}>
          Puzzle {2 - round} →
        </button>
      </div>
    </div>
  );
}
const square = (i: number) => "abcdefgh"[i % 8] + (8 - Math.floor(i / 8));

function Rally() {
  const court = useRef<SVGSVGElement>(null);
  const player = useRef(300);
  const [round, start] = useState(0),
    [hits, score] = useState(0),
    [running, run] = useState(false);
  function position(x: number) {
    const n = Math.min(530, Math.max(70, x));
    player.current = n;
    court.current
      ?.querySelector(".racket")
      ?.setAttribute("transform", "translate(" + n + " 304)");
  }
  function aim(e: PointerEvent<SVGSVGElement>) {
    const b = e.currentTarget.getBoundingClientRect();
    position((600 * (e.clientX - b.left)) / b.width);
  }
  useEffect(() => {
    if (!round) return;
    const svg = court.current!,
      ball = svg.querySelector(".shuttle")!,
      rival = svg.querySelector(".rival")!;
    let frame = 0,
      last = performance.now(),
      from = 300,
      to = 300,
      t = 0,
      down = true,
      count = 0,
      opponent = 300;
    function animate(now: number) {
      const dt = Math.min(0.035, (now - last) / 1000);
      last = now;
      t = Math.min(
        1,
        t + dt * (down ? Math.min(1.55, 0.86 + count * 0.055) : 1.32),
      );
      const x = from + (to - from) * t;
      const height = 4 * t * (1 - t);
      const y = down ? 64 + 232 * t - height * 65 : 296 - 232 * t - height * 53;
      if (!down) opponent += (to - opponent) * (1 - Math.exp(-dt * 7));
      rival.setAttribute("transform", "translate(" + opponent + " 56)");
      ball.setAttribute(
        "transform",
        "translate(" +
          x +
          " " +
          y +
          ") rotate(" +
          (down ? 0 : 180) +
          ") scale(" +
          (1 + height * 0.38) +
          ")",
      );
      if (t >= 1) {
        if (down && Math.abs(x - player.current) > 68) {
          run(false);
          return;
        }
        tick("hit");
        if (down) {
          score(++count);
          if (count === 10) record("rally");
        }
        from = to;
        to = 85 + Math.random() * 430;
        down = !down;
        t = 0;
      }
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [round]);
  function serve() {
    if (!running) {
      position(300);
      score(0);
      run(true);
      start(round + 1);
      court.current?.focus();
    }
  }
  return (
    <div className="game badminton">
      <p>Move the bottom racket with your pointer, touch or arrow keys.</p>
      <svg
        viewBox="0 0 600 350"
        ref={court}
        tabIndex={0}
        role="application"
        aria-label="Badminton court. Use left and right arrows to move, space to serve."
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight", " "].includes(e.key)) {
            e.preventDefault();
            if (e.key === " ") serve();
            else position(player.current + (e.key === "ArrowLeft" ? -32 : 32));
          }
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          aim(e);
        }}
        onPointerMove={aim}
      >
        <defs>
          <pattern
            id="strings"
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
          >
            <rect
              width="7"
              height="7"
              fill="#fff8e5"
              stroke="#8f918d"
              strokeWidth=".8"
            />
          </pattern>
        </defs>
        <rect width="600" height="350" fill="#8ab6a6" />
        <g stroke="white" fill="none" strokeWidth="3">
          <path d="M28 13H572V337H28ZM28 100H572M28 250H572M300 13V100M300 250V337M52 13V337M548 13V337" />
          <path
            d="M0 175H600"
            strokeWidth="8"
            stroke="#193c3a"
            strokeDasharray="2 2"
          />
        </g>
        <g stroke="#191714" strokeWidth="5">
          <g className="rival" transform="translate(300 56)">
            <path d="M0 0L-54 -66" strokeWidth="10" />
            <ellipse rx="49" ry="16" fill="url(#strings)" stroke="#b44425" />
          </g>
          <g className="racket" transform="translate(300 304)">
            <path d="M0 0L54 66" strokeWidth="10" />
            <ellipse rx="66" ry="19" fill="url(#strings)" stroke="#17437e" />
          </g>
          <g
            className="shuttle"
            transform="translate(300 110)"
            fill="#fff"
            strokeWidth="2"
          >
            <path d="M-6 3L-13 -19H13L6 3ZM0 3V-19" />
            <circle r="7" cy="4" fill="#ffe05c" />
          </g>
        </g>
      </svg>
      <div className="actions">
        <button className="pill" onClick={serve} disabled={running}>
          {running ? "In play" : round ? "Serve again" : "Serve"}
        </button>
        <output>
          {round && !running ? "Rally over · " : ""}Returns {hits}
        </output>
      </div>
    </div>
  );
}

function Edit() {
  const [time, set] = useState(0),
    [playing, run] = useState(false);
  const current = useRef(0);
  function seek(v: number) {
    current.current = v;
    set(v);
  }
  useEffect(() => {
    if (!playing) return;
    let frame = 0,
      start = performance.now() - current.current * 1000;
    function play(now: number) {
      const t = Math.min(9, (now - start) / 1000);
      seek(t);
      if (t < 9) frame = requestAnimationFrame(play);
      else run(false);
    }
    frame = requestAnimationFrame(play);
    return () => cancelAnimationFrame(frame);
  }, [playing]);
  const shot = Math.min(2, Math.floor(time / 3)),
    p = time / 9;
  return (
    <div className="game cutting">
      <p>Scrub through a day at sea. Watch the horizon across the cuts.</p>
      <svg
        viewBox="0 0 600 290"
        aria-label="A sailboat passes a lighthouse from sunrise to night"
      >
        <rect
          width="600"
          height="290"
          fill={["#ffdcac", "#a1d2ee", "#252b4d"][shot]}
        />
        <g
          transform={
            [
              "translate(0 0)",
              "translate(-192 -95) scale(1.55)",
              "translate(-150 -38) scale(1.25)",
            ][shot]
          }
        >
          <circle
            cx={118 + 400 * p}
            cy={135 - Math.sin(Math.PI * p) * 90}
            r="37"
            fill={shot === 2 ? "#fff5df" : "#ffae52"}
          />
          <path
            d="M0 185L93 115L205 181L315 105L448 181L512 148L600 182V320H0Z"
            fill="#4a7385"
          />
          <path
            d="M0 182H600V335H0Z"
            fill={shot === 2 ? "#163752" : "#579aaa"}
          />
          <path d="M412 194L465 160L514 162L578 194Z" fill="#273e48" />
          <path d="M469 162L476 77H498L505 162Z" fill="#fff7dc" />
          <path
            d="M467 79L487 57L507 79ZM472 114L501 99L502 117L471 133Z"
            fill="#d15540"
          />
          {shot === 2 && <path d="M483 88L-20 18L0 170Z" fill="#ffe7a358" />}
          <g
            transform={
              "translate(" +
              (80 + p * 394) +
              " " +
              (218 + Math.sin(p * 24) * 3) +
              ") rotate(" +
              Math.sin(p * 22) * 3 +
              ")"
            }
            stroke="#202731"
            strokeWidth="3"
          >
            <path d="M-56 -12H56L33 9H-30Z" fill="#c55a3d" />
            <path
              d="M-5 -12V-107M-6 -97L-48 -22H-6ZM1 -86L40 -22H1Z"
              fill="#fffae8"
            />
          </g>
          <path
            d="M10 241H121M166 260H299M351 240H475M312 280H491M410 215H449M4 201H138"
            stroke="#e9ffff"
            strokeWidth="3"
            strokeDasharray="23 6 48 12"
            strokeDashoffset={-p * 140}
          />
        </g>
      </svg>
      <input
        className="scrubber"
        aria-label="Playhead in seconds"
        type="range"
        min="0"
        max="9"
        step=".01"
        value={time}
        onChange={(e) => {
          run(false);
          seek(+e.target.value);
        }}
      />
      <div className="cuts">
        {["Dawn", "Noon", "Night"].map((s, i) => (
          <button
            key={s}
            aria-pressed={i === shot}
            onClick={() => {
              run(false);
              seek(i * 3);
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="actions">
        <button
          className="pill"
          onClick={() => {
            if (time >= 9) seek(0);
            run(!playing);
          }}
        >
          {playing ? "Pause" : "Play"}
        </button>
        <output>{time.toFixed(2)} / 9.00 s</output>
      </div>
    </div>
  );
}

function Comic() {
  const [i, flip] = useState(0);
  return (
    <div className="game comic">
      <p>Paper flight · A three-panel story</p>
      <button
        aria-label="Turn the page"
        onClick={() => {
          tick("paper");
          flip((i + 1) % 3);
        }}
      >
        <svg
          key={i}
          viewBox="0 0 580 310"
          stroke="#211e22"
          strokeWidth="4"
          strokeLinejoin="round"
          fill="#fffefa"
        >
          <defs>
            <pattern
              id="halftone"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="4" cy="4" r="1.5" fill="#28252b" stroke="none" />
            </pattern>
          </defs>
          <rect
            width="580"
            height="310"
            fill={["#f1d5ae", "#fcf9f0", "#b2d9ee"][i]}
          />
          <rect width="580" height="310" fill="url(#halftone)" opacity=".28" />
          {i === 0 ? (
            <g transform="translate(10 35)">
              <path d="M43 205L330 43L468 167L185 263Z" />
              <path
                strokeDasharray="6 5"
                d="M43 205L468 167M43 205L384 92M43 205L383 205"
              />
              <path
                d="M575 21Q489 95 424 101Q356 112 329 146Q317 172 355 159L411 145L364 176Q346 199 379 196Q415 191 484 156L573 128"
                fill="#f6b394"
              />
            </g>
          ) : i === 1 ? (
            <g>
              {Array.from({ length: 32 }, (_, j) => (
                <path
                  key={j}
                  transform={"rotate(" + j * 11.25 + " 290 155)"}
                  d="M290 -255L293 38L305 -255Z"
                  fill="#241f23"
                  stroke="none"
                />
              ))}
              <path d="M0 65L580 25L580 215L0 266Z" />
              <path d="M80 126Q181 53 273 142Q174 266 80 126Z" />
              <ellipse cx="179" cy="149" rx="47" ry="52" fill="#27334e" />
              <circle cx="194" cy="133" r="17" />
              <path
                d="M0 88L138 58L65 113L197 54L131 95L261 44L280 126L315 42L377 37L0 11Z"
                fill="#22232e"
              />
              <path
                d="M320 179L515 81L431 199L402 164L366 186L365 157Z"
                fill="#ffc45f"
              />
              <path d="M365 157L515 81L402 164L366 186" />
            </g>
          ) : (
            <g>
              <path
                d="M0 244L43 188H102V259H165V210H206V261H320V230H460V164H506V219H580V310H0Z"
                fill="#414354"
              />
              <path d="M0 146Q60 95 80 123Q138 32 218 117L256 142ZM320 190Q378 123 418 161L443 188Z" />
              <path
                d="M18 305Q155 94 204 169T427 80"
                strokeDasharray="6 8"
                fill="none"
              />
              <path
                d="M381 76L531 31L457 118L432 89L411 110L412 83Z"
                fill="#ffc45f"
              />
              <path d="M412 83L531 31L432 89L411 110" />
            </g>
          )}
          <path d="M18 12H153V62H18Z" />
          <text
            x="85"
            y="46"
            textAnchor="middle"
            fill="#161616"
            stroke="none"
            fontFamily="var(--script)"
            fontSize="30"
          >
            {["Fold.", "Steady…", "Fly!"][i]}
          </text>
        </svg>
      </button>
      <div className="actions">
        <button className="game-link" onClick={() => flip((i + 2) % 3)}>
          Previous
        </button>
        <output>{i + 1} / 3</output>
        <button className="game-link" onClick={() => flip((i + 1) % 3)}>
          Next
        </button>
      </div>
    </div>
  );
}
function Layout() {
  const [order, sort] = useState([0, 1, 2, 3]),
    [picked, select] = useState(-1);
  const drag = useRef<{
    x: number;
    y: number;
    el: HTMLButtonElement;
    i: number;
  } | null>(null);
  const moved = useRef(false);
  function swap(a: number, b: number) {
    const next = order.slice();
    [next[a], next[b]] = [next[b], next[a]];
    sort(next);
    select(-1);
    tick();
  }
  function end(e: PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const grid = d.el.parentElement!;
    d.el.style.translate = "";
    d.el.style.zIndex = "";
    if (!moved.current || e.type === "pointercancel") return;
    const target = Array.from(grid.children).findIndex((n) => {
      const b = n.getBoundingClientRect();
      return (
        e.clientX >= b.left &&
        e.clientX <= b.right &&
        e.clientY >= b.top &&
        e.clientY <= b.bottom
      );
    });
    if (target >= 0) swap(d.i, target);
  }
  return (
    <div className="game layout-game">
      <p>Drag a block to swap it with another, or select two blocks.</p>
      <div className="tiles">
        {order.map((id, i) => (
          <button
            key={id}
            className={"tile t" + id}
            aria-pressed={i === picked}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              moved.current = false;
              drag.current = {
                i,
                x: e.clientX,
                y: e.clientY,
                el: e.currentTarget,
              };
            }}
            onPointerMove={(e) => {
              const d = drag.current;
              if (!d || e.currentTarget !== d.el) return;
              const x = e.clientX - d.x,
                y = e.clientY - d.y;
              if (Math.hypot(x, y) < 5 && !moved.current) return;
              moved.current = true;
              d.el.style.zIndex = "2";
              d.el.style.translate = x + "px " + y + "px";
            }}
            onPointerUp={end}
            onPointerCancel={end}
            onClick={(e) => {
              if (e.detail && moved.current) return;
              if (picked === -1) select(i);
              else swap(picked, i);
            }}
          >
            {id === 0 ? (
              <strong>Studio.</strong>
            ) : id === 1 ? (
              <svg viewBox="0 0 180 90" aria-label="Landscape">
                <circle cx="52" cy="31" r="22" fill="#ffeb97" />
                <path d="M0 90L88 9L180 90Z" fill="#31594e" />
                <path d="M90 90L168 26L180 48V90Z" fill="#72af8d" />
              </svg>
            ) : id === 2 ? (
              <span>Explore ↗</span>
            ) : (
              <small>
                Design
                <br />
                in motion.
              </small>
            )}
          </button>
        ))}
      </div>
      <button
        className="game-link"
        onClick={() => {
          sort([0, 1, 2, 3]);
          select(-1);
        }}
      >
        Reset layout ↺
      </button>
    </div>
  );
}
const toys = [Chess, Rally, Edit, Comic, Layout];
export default function Playground({ index }: { index: number }) {
  const Game = toys[index];
  return <Game />;
}
