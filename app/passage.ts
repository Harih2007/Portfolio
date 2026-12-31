import { clamp } from "./scroll";

export const mix = (from: number, to: number, t: number) =>
  from + (to - from) * t;
export function ease(a: number, b: number, value: number) {
  const x = clamp((value - a) / (b - a));
  return x * x * (3 - 2 * x);
}

// Layout coordinates ignore transforms and the current position of a sticky parent.
export function box(node: HTMLElement, root: HTMLElement) {
  let x = 0,
    y = 0;
  for (
    let e: HTMLElement | null = node;
    e && e !== root;
    e = e.offsetParent as HTMLElement | null
  ) {
    x += e.offsetLeft;
    y += e.offsetTop;
  }
  const w = node.offsetWidth,
    h = node.offsetHeight;
  return { x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
}
export function routeEdge(road: HTMLElement) {
  const line = road.querySelector<SVGSVGElement>(".route")!;
  const { left, top, width, height } = line.getBoundingClientRect();
  return {
    x: left + Math.max(10, width * 0.125),
    start: top + scrollY,
    end: top + scrollY + height,
  };
}
type Point = { x: number; y: number };
export function curve(a: Point, b: Point, c: Point, d: Point, t: number) {
  const s = 1 - t,
    a0 = s * s * s,
    a1 = 3 * s * s * t,
    a2 = 3 * s * t * t,
    a3 = t * t * t;
  return {
    x: a.x * a0 + b.x * a1 + c.x * a2 + d.x * a3,
    y: a.y * a0 + b.y * a1 + c.y * a2 + d.y * a3,
  };
}

// Project the same skill coordinates onto the ink and the timeline, in the
// orbit's own space. The route finishes at the first measured hackathon point.
export function orbitPassage(orbit: HTMLElement, road: HTMLElement) {
  const guide = orbit.querySelector<SVGSVGElement>(".guide")!;
  const line = guide.querySelector("polyline")!;
  const original = line.getAttribute("points")!;
  const controls = original
    .split(" ")
    .map((pair) => pair.split(",").map(Number));
  const deck = document.querySelector<HTMLElement>(".deck")!;
  const skill = orbit.closest("section")!;
  const title = skill.querySelector("h2")!;
  const count = orbit.querySelectorAll(".planet").length;
  const ink = Array.from({ length: count }, (_, i) => ({
    x: Math.sin(i * 2.4) * 0.41,
    y: ((i * 7) % count) / count - 0.5,
  }));
  let origin = box(deck, deck.closest<HTMLElement>(".stick")!);
  let center = box(orbit, orbit.parentElement!);
  let height = 1,
    exit = 0,
    edge = { x: 0, start: 0, end: 0 },
    entry = 0,
    screen = 1;
  let a = { x: 0, y: 0 },
    b = a,
    c = a,
    d = a,
    e = a,
    f = a,
    g = a;
  let bent = false;
  function measure() {
    const sticky = skill.firstElementChild as HTMLElement;
    origin = box(deck, deck.closest<HTMLElement>(".stick")!);
    center = box(orbit, sticky);
    height = sticky.offsetHeight;
    screen = innerWidth;
    entry = skill.offsetTop;
    exit = entry + skill.offsetHeight;
    edge = routeEdge(road);
    const join =
      exit +
      road.closest<HTMLElement>("section")!.querySelector("h2")!.offsetTop;
    const side = screen * 0.94 - center.cx,
      base = height - center.cy;
    const end = edge.start - exit + base;
    a = { x: -0.21 * screen, y: base - 0.29 * height };
    b = { x: -0.07 * screen, y: base - 0.04 * height };
    c = { x: side, y: base - 0.19 * height };
    d = { x: side, y: base + (join - exit) };
    e = { x: side, y: end - 0.04 * height };
    f = { x: edge.x - center.cx, y: end - 0.17 * height };
    g = { x: edge.x - center.cx, y: end };
  }
  function frame(
    y: number,
    reduced: boolean,
    spin: number,
    sx: number,
    sy: number,
  ) {
    const entering = reduced ? 1 : clamp(1 + (y - entry) / height);
    const leaving = reduced ? 0 : clamp(1 + (y - exit) / height);
    const unwind = ease(0.015, 0.73, leaving),
      drain = ease(0.61, 0.97, leaving);
    const w = center.w;
    title.style.opacity = String(
      ease(0.58, 0.88, entering) * (1 - ease(0.08, 0.36, leaving)),
    );
    guide.style.opacity = String(
      ease(0.43, 0.91, entering) *
        (0.65 + 0.3 * unwind) *
        (1 - ease(0.86, 0.98, leaving)),
    );
    function thread(q: number, x: number, y: number) {
      const u = mix(q, 1, drain);
      const target =
        u < 0.52
          ? curve(a, b, c, d, u / 0.52)
          : curve(d, e, f, g, (u - 0.52) / 0.48);
      return { x: mix(x, target.x, unwind), y: mix(y, target.y, unwind) };
    }
    if (unwind > 0) {
      bent = true;
      guide.style.transform = "none";
      const cos = Math.cos(spin),
        sin = Math.sin(spin);
      const adjusted = controls.map(([x, y], i) => {
        x -= 50;
        y -= 50;
        const v = thread(
          i / (controls.length - 1),
          ((x * cos - y * sin) * sx * w) / 100,
          ((y * cos + x * sin) * sy * w) / 100,
        );
        return (
          (50 + (100 * v.x) / w).toFixed(2) +
          "," +
          (50 + (100 * v.y) / w).toFixed(2)
        );
      });
      line.setAttribute("points", adjusted.join(" "));
      line.style.stroke = "var(--ink)";
    } else {
      if (bent) {
        line.setAttribute("points", original);
        line.style.stroke = "";
        bent = false;
      }
      guide.style.transform =
        "scale(" + sx + "," + sy + ") rotate(" + spin + "rad)";
    }
    return function pose(i: number, dx: number, dy: number) {
      if (entering < 1) {
        const q = i / (count - 1),
          dot = ink[i];
        const t = ease(0.07 + 0.16 * q, 0.66 + 0.31 * q, entering);
        const x = origin.cx - center.cx + dot.x * origin.w;
        const y =
          origin.cy -
          origin.h * dot.y * 0.72 -
          height -
          center.cy +
          height * 0.14;
        const arc = Math.sin(t * Math.PI);
        const fade = ease(0.085 + 0.15 * q, 0.19 + 0.15 * q, entering);
        return {
          x: mix(x, dx, t) + arc * dot.x * screen * 0.69,
          y: mix(y, dy, t) - arc * height * 0.09,
          size: 0.105 + 0.895 * ease(0.44, 1, t),
          opacity: fade,
          logo: ease(0.35, 0.8, t),
        };
      }
      if (leaving > 0) {
        const q = i / (count - 1),
          p = thread(q, dx, dy);
        const collapse = ease(
          0.015 + 0.19 * (1 - q),
          0.37 + 0.17 * (1 - q),
          leaving,
        );
        return {
          ...p,
          size: 1 - 0.92 * collapse,
          opacity: 1 - ease(0.53, 0.78, leaving),
          logo: 1 - ease(0.44, 0.94, collapse),
        };
      }
      return { x: dx, y: dy, size: 1, opacity: 1, logo: 1 };
    };
  }
  return { measure, frame };
}
