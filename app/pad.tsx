import { useEffect, useRef, useState, type PointerEvent } from "react";
import { tick } from "./studio";
import { desk } from "./guide";
const storage = "hari.pencil.1";
let memory: string[] = [];
export function loadSketch(): string[] {
  try {
    const data = JSON.parse(sessionStorage.getItem(storage) || "[]");
    if (Array.isArray(data))
      return data
        .filter((d) => typeof d === "string" && /^[ML0-9. ,]+$/.test(d))
        .slice(-180);
  } catch {}
  return memory;
}
function saveSketch(paths: string[]) {
  memory = paths;
  try {
    sessionStorage.setItem(storage, JSON.stringify(paths));
  } catch {}
  window.dispatchEvent(new Event("hari:ink"));
}
export function Pad({ compact = false }: { compact?: boolean }) {
  const [lines, draw] = useState<string[]>(loadSketch);
  useEffect(() => {
    const sync = () => draw(memory);
    window.addEventListener("hari:ink", sync);
    return () => window.removeEventListener("hari:ink", sync);
  }, []);
  const pending = useRef<SVGPathElement>(null),
    stroke = useRef(""),
    bounds = useRef<DOMRect | null>(null);
  function update(next: string[]) {
    draw(next);
    saveSketch(next);
  }
  function point(e: PointerEvent<SVGSVGElement>) {
    const rect = bounds.current!;
    const x = Math.round((400 * (e.clientX - rect.x)) / rect.width),
      y = Math.round((320 * (e.clientY - rect.y)) / rect.height);
    if (x < 0 || x > 400 || y < 0 || y > 320) return;
    const pt = x + " " + y;
    stroke.current += stroke.current
      ? "L" + pt
      : "M" + pt + "L" + (x + 0.2) + " " + y;
    pending.current!.setAttribute("d", stroke.current);
    tick("pencil");
  }
  function commit() {
    if (!stroke.current) return;
    update([...lines.slice(-179), stroke.current]);
    stroke.current = "";
    pending.current?.removeAttribute("d");
  }
  return (
    <div className={"sketch-pad" + (compact ? " compact-pad" : "")}>
      <svg
        viewBox="0 0 400 320"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-label="Drawing surface. Draw with a mouse, finger or pen."
        data-tool=""
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          bounds.current = e.currentTarget.getBoundingClientRect();
          e.currentTarget.setPointerCapture(e.pointerId);
          point(e);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) point(e);
        }}
        onLostPointerCapture={commit}
        onPointerUp={commit}
      >
        {lines.map((d, i) => (
          <path key={i} d={d} />
        ))}
        <path ref={pending} />
      </svg>
      {!lines.length && <em>Draw here</em>}
      <div className="layer-tabs">
        <button
          disabled={!lines.length}
          onClick={() => update(lines.slice(0, -1))}
        >
          Undo
        </button>
        <button disabled={!lines.length} onClick={() => update([])}>
          Clear
        </button>
        <button onClick={() => desk("print")}>Use on postcard</button>
      </div>
    </div>
  );
}
export function Margin() {
  const [open, toggle] = useState(false);
  return (
    <aside className={"margin-note" + (open ? " unfolded" : "")} data-tool="">
      <button
        aria-expanded={open}
        onClick={() => {
          toggle(!open);
          tick("paper");
        }}
      >
        {open ? "Close ×" : "✎ Draw here"}
      </button>
      {open && <Pad compact />}
    </aside>
  );
}
