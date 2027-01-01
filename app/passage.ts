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

// The stars are sampled from the same coordinates as the train's SVG.
// At the other end the spiral stretches into five folds above the hobby panels.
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
  let starts: { x: number; y: number }[] = [];
  let ends: typeof starts = [];
  function measure() {
    const sticky = skill.firstElementChild as HTMLElement;
    const center = box(orbit, sticky);
    const train = box(rail, rail.closest<HTMLElement>(".stick")!);
    const group = box(panels, panels.closest<HTMLElement>("section")!);
    height = sticky.offsetHeight;
    entry = skill.offsetTop;
    exit = entry + skill.offsetHeight;
    const compact = innerWidth <= 720 && innerHeight > innerWidth;
    const unit = train.w / 1320;
    starts = Array.from({ length: count }, (_, i) => ({
      x: train.x + (19 + ((i * 137) % 1280)) * unit - center.cx,
      y:
        train.y +
        ((15 + ((i * i * 59) % 131)) * (compact ? 1.7 : 1) -
          (compact ? 111 : 0)) *
          unit -
        height -
        center.cy,
    }));
    ends = starts.map((_, i) => ({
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
    const lift = railOffset(entering) * height;
    // All the stars reach their own orbit before the discs appear. Move
    // the guide and lettering with the same centre, including on reversal.
    const offset = (1 - entering) * height;
    const ring = 0.74 + 0.26 * ease(0.55, 1, entering);
    const shift = offset > 0 ? "0 " + (-offset).toFixed(2) + "px" : "";
    if (guide.style.translate !== shift) guide.style.translate = shift;
    if (title.style.translate !== shift) title.style.translate = shift;
    const leaving = reduced ? 0 : clamp(1 + (y - exit) / height);
    title.style.opacity = String(
      ease(0.83, 0.96, entering) * (1 - ease(0.04, 0.36, leaving)),
    );
    guide.style.opacity = String(
      0.65 * ease(0.53, 0.94, entering) * (1 - ease(0, 0.42, leaving)),
    );
    guide.style.transform =
      "scale(" + sx * ring + "," + sy * ring + ") rotate(" + spin + "rad)";
    return function pose(i: number, dx: number, dy: number) {
      if (entering < 1) {
        const delay = 0.1 * (i / (count - 1));
        const t = ease(0.33 + delay * 0.4, 0.55 + delay * 0.3, entering);
        const point = starts[i];
        const arc = Math.sin(t * Math.PI);
        return {
          x:
            mix(point.x, dx * ring, t) +
            arc * height * 0.033 * Math.sin(i * 2.4),
          y: mix(point.y + lift, dy * ring - offset, t) - arc * height * 0.028,
          size:
            ring * (0.18 + 0.82 * ease(0.47 + delay, 0.76 + delay, entering)),
          opacity: ease(0.37, 0.48, entering),
          logo: ease(0.55 + delay, 0.71 + delay, entering),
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
