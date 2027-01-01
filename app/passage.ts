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
    scale: width < 100 ? 0.57 : width < 180 ? 0.8 : 1.04,
    start: top + scrollY,
    end: top + scrollY + height,
  };
}
export const ribbonExit = 0.285;
export const tunnelEnd = 0.39;
export const railOffset = (p: number) =>
  p * 0.67 * (1 - ease(tunnelEnd, 0.82, p));

// The last rail meets the outside of the live spiral. All coordinates are
// relative to the sticky skills canvas, including when scrolling backwards.
export function orbitPassage(orbit: HTMLElement) {
  const guide = orbit.querySelector<SVGSVGElement>(".guide")!;
  const skill = orbit.closest("section")!;
  const title = skill.querySelector("h2")!;
  const rail = document.querySelector<HTMLElement>(".rail")!;
  const panels = document.querySelector<HTMLElement>(".hobbies > div")!;
  const count = orbit.querySelectorAll(".planet").length;
  let height = 1,
    exit = 0,
    entry = 0;
  const link = skill.querySelector<SVGPathElement>(".rail-link path")!;
  const coil = guide.querySelector<SVGPolylineElement>(".coil-ink")!;
  const dots = guide.querySelector<SVGPolylineElement>("polyline")!;
  let ends: { x: number; y: number }[] = [];
  let cx = 0,
    cy = 0,
    tx = 0,
    ty = 0,
    outerX = 0,
    outerY = 0;
  function measure() {
    const sticky = skill.firstElementChild as HTMLElement;
    const center = box(orbit, sticky);
    const train = box(rail, rail.closest<HTMLElement>(".stick")!);
    const group = box(panels, panels.closest<HTMLElement>("section")!);
    height = sticky.offsetHeight;
    entry = skill.offsetTop;
    exit = entry + skill.offsetHeight;
    cx = center.cx;
    cy = center.cy;
    tx = train.x + train.w * 0.765;
    ty = train.y + (train.w * 306) / 1320 - height;
    const last = coil.points.getItem(coil.points.numberOfItems - 1);
    outerX = ((last.x - 50) * center.w) / 100;
    outerY = ((last.y - 50) * center.h) / 100;
    ends = Array.from({ length: count }, (_, i) => ({
      x: group.x + group.w * (((i % 5) + 0.5) / 5) - center.cx,
      y: height - center.cy + group.y - 12 - Math.floor(i / 5) * 14,
    }));
  }
  function frame(
    y: number,
    reduced: boolean,
    spin: number,
    sx: number,
    sy: number,
  ) {
    const entering = reduced ? 1 : clamp(1 + (y - entry) / height);
    const offset = (1 - entering) * height * ease(0.29, 0.71, entering);
    const ring = 0.61 + 0.39 * ease(0.41, 1, entering);
    const winding = ease(0.48, 0.91, entering);
    const drawing = entering > 0.28 && entering < 0.73;
    if (drawing) {
      const cos = Math.cos(spin),
        sin = Math.sin(spin);
      const x = cx + sx * ring * (outerX * cos - outerY * sin);
      const y = cy - offset + sy * ring * (outerX * sin + outerY * cos);
      const from = ty + railOffset(entering) * height;
      const bend = Math.min(cx * 0.42, height * 0.18);
      link.setAttribute(
        "d",
        `M${tx} ${from} C${tx + bend} ${from} ${x + bend} ${y} ${x} ${y}`,
      );
      link.style.strokeDashoffset = String(
        1 - ease(0.28, 0.49, entering) - ease(0.51, 0.73, entering),
      );
    }
    link.style.opacity = drawing ? ".68" : "0";
    coil.style.strokeDashoffset = String(winding - 1);
    coil.style.opacity = String(1 - ease(0.76, 0.97, entering));
    dots.style.opacity = String(ease(0.66, 0.96, entering));
    const shift = offset > 0 ? "0 " + (-offset).toFixed(2) + "px" : "";
    if (guide.style.translate !== shift) guide.style.translate = shift;
    if (title.style.translate !== shift) title.style.translate = shift;
    const leaving = reduced ? 0 : clamp(1 + (y - exit) / height);
    title.style.opacity = String(
      ease(0.49, 0.69, entering) * (1 - ease(0.04, 0.36, leaving)),
    );
    guide.style.opacity = String(
      0.65 * ease(0.45, 0.5, entering) * (1 - ease(0, 0.42, leaving)),
    );
    guide.style.transform =
      "scale(" + sx * ring + "," + sy * ring + ") rotate(" + spin + "rad)";
    return function pose(i: number, dx: number, dy: number) {
      if (entering < 1) {
        // The outer marks ink first. Reveal each brand in its own slot.
        const f = i / (count - 1);
        const along = 1 - f * (0.62 + 0.38 * f);
        const mark = ease(along - 0.06, along + 0.02, winding);
        const show = ease(0.53 + along * 0.26, 0.7 + along * 0.26, entering);
        return {
          x: dx * ring,
          y: dy * ring - offset,
          size: ring * (0.105 + 0.895 * show),
          opacity: Math.max(mark * ease(0.46, 0.52, entering), show),
          logo: show,
        };
      }
      if (leaving > 0) {
        const delay = (i % 5) * 0.033;
        const t = ease(0.035 + delay, 0.77 + delay, leaving);
        const point = ends[i];
        return {
          x: mix(dx, point.x, t),
          y: mix(dy, point.y, t),
          size: 1 - 0.88 * ease(0.12, 0.82, t),
          opacity: 1 - ease(0.74, 1, t),
          logo: 1 - ease(0.12, 0.67, t),
        };
      }
      return { x: dx, y: dy, size: 1, opacity: 1, logo: 1 };
    };
  }
  return { measure, frame };
}
