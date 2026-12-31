import { clamp } from "./scroll";
import { box, ease, mix, routeEdge } from "./passage";
type Art = HTMLElement | SVGElement;
const at = <T extends Art = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const n = (v: number) => v.toFixed(3);
const px = (v: number) => n(v) + "px";
const move = (x: number, y: number) =>
  "translate3d(" + px(x) + "," + px(y) + ",0)";

// Every chapter uses its existing artwork. All layout reads are batched on resize.
// The scroll loop only advances chapters whose playheads changed since the last frame.
export function connectChapters() {
  const work = at("#work"),
    research = at("#research"),
    skills = at("#skills"),
    story = at("#hackathons"),
    book = at("#about"),
    journey = at("#experience"),
    hobbies = at("#hobbies"),
    footer = at("#contact");
  const stage = at(".stage"),
    ribbon = at<SVGSVGElement>(".ribbon"),
    wave = at<SVGPathElement>("#wave"),
    type = ribbon.querySelector("text")!;
  const wheel = at(".wheel"),
    dial = at(".wheel .dial"),
    phone = at(".wheel .phone-shot"),
    shot = at(".phone-shot .shot");
  const arc = at<SVGSVGElement>(".wheel .arc");
  const deck = at(".deck"),
    pin = at("#research .stick"),
    road = at(".road"),
    paper = at(".notebook");
  const pen = at<SVGSVGElement>(".journal-line"),
    thread = pen.querySelector("path")!,
    stamp = pen.querySelector("g")!,
    doodle = stamp.querySelector("path")!;
  const track = at<SVGGElement>(".train .track"),
    depart = at<SVGGElement>(".train .depart"),
    rail = at(".rail");
  const panels = at(".hobbies>div"),
    air = at<SVGSVGElement>(".airmail"),
    trail = air.querySelector("path")!,
    plane = air.querySelector("g")!;
  const bands = [...ribbon.querySelectorAll("use")].map((node) => ({
    node,
    width: Number(node.getAttribute("stroke-width")),
  }));
  const originalWave = wave.getAttribute("d")!,
    originalTrail = trail.getAttribute("d")!;
  const touched = new Map<Art, Set<string>>();
  function set(node: Art, property: string, value: string | number) {
    let keys = touched.get(node);
    if (!keys) {
      keys = new Set();
      touched.set(node, keys);
    }
    keys.add(property);
    node.style.setProperty(property, String(value));
  }
  let frame = 0;
  const clips: {
    from: number;
    to: number;
    last: number;
    paint: (p: number) => void;
  }[] = [];
  function clip(from: number, to: number, paint: (p: number) => void) {
    clips.push({ from, to: Math.max(from + 1, to), last: -1, paint });
  }
  function draw() {
    frame = 0;
    const y = scrollY;
    for (const clip of clips) {
      const p = clamp((y - clip.from) / (clip.to - clip.from));
      if (p === clip.last) continue;
      clip.last = p;
      clip.paint(p);
    }
  }
  function queue() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function measure() {
    const screen = document.documentElement.clientWidth;
    const h = pin.offsetHeight;
    const workTop = work.offsetTop,
      cveTop = research.offsetTop,
      skillsTop = skills.offsetTop,
      storyTop = story.offsetTop,
      aboutTop = book.offsetTop,
      trainTop = journey.offsetTop,
      playTop = hobbies.offsetTop,
      mailTop = footer.offsetTop;
    const rim = box(wheel, work.firstElementChild as HTMLElement),
      page = box(deck, pin),
      journal = box(paper, book);
    const css = getComputedStyle(ribbon);
    const left = parseFloat(css.left) || 0,
      top = stage.offsetTop + (parseFloat(css.top) || 0);
    const sx = 1440 / Math.max(1, parseFloat(css.width)),
      sy = 220 / Math.max(1, parseFloat(css.height));
    const center = (rim.cx - left) * sx,
      rx = (rim.w * sx) / 2,
      ry = (rim.w * sy) / 2;
    const apex = workTop + rim.y - top;
    const sourceY =
      rim.y +
      phone.offsetTop +
      phone.offsetHeight -
      arc.getBoundingClientRect().height;
    const flipX = page.cx - rim.cx,
      flipY = h + page.cy - sourceY;
    const edge = routeEdge(road);
    const railFrame = box(rail, journey.firstElementChild as HTMLElement);
    const trackUnit = railFrame.w / 1320;
    const railStart = railFrame.y + 306 * trackUnit;
    const bookLine =
      aboutTop + journal.y + journal.h - Math.min(36, journal.w * 0.052);
    const distance = trainTop + railStart - bookLine;
    const panelBox = box(panels, hobbies);
    const landing = air.getBoundingClientRect();
    const unit = landing.width / 300;
    const planeTop = landing.top + scrollY;
    const endY = Math.max(
      0,
      document.documentElement.scrollHeight - innerHeight,
    );
    const launchY = playTop + panelBox.y + panelBox.h;
    clips.length = 0;
    // The actual marquee keeps running as its two cubic segments settle on
    // the dial. Interpolate in the original SVG coordinates, including on phones.
    clip(workTop - h, workTop, (p) => {
      const u = ease(0.045, 0.755, p),
        thin = ease(0.5, 0.8, p);
      if (u === 0) wave.setAttribute("d", originalWave);
      else if (p < 0.84) {
        const x = (a: number, b: number) => n(mix(a, b, u));
        const k = 0.55228475;
        const path = [
          "M",
          x(-100, center - rx),
          x(177, ry),
          "C",
          x(250, center - rx),
          x(-50, ry * (1 - k)),
          x(475, center - rx * k),
          x(159, 0),
          x(741, center),
          x(159, 0),
          "S",
          x(1220, center + rx),
          x(-25, ry * (1 - k)),
          x(1540, center + rx),
          x(121, ry),
        ];
        wave.setAttribute("d", path.join(" "));
      }
      set(ribbon, "transform", p === 0 ? "none" : move(0, apex * u));
      set(ribbon, "opacity", 1 - ease(0.665, 0.81, p));
      set(ribbon, "visibility", p >= 0.81 ? "hidden" : "visible");
      set(type, "opacity", 1 - ease(0.37, 0.59, p));
      for (const { node, width } of bands)
        set(node, "stroke-width", width * (1 - thin * 0.97));
      set(stage, "--hero-exit", 1 - ease(0.52, 0.875, p));
      set(stage, "--asides", 1 - ease(0.075, 0.31, p));
      set(work, "--work-title", ease(0.6, 0.84, p));
      set(
        dial,
        "clip-path",
        p >= 0.84
          ? "none"
          : "inset(0 " + n(50 * (1 - ease(0.39, 0.84, p))) + "%)",
      );
      set(wheel, "--wheel-in", ease(0.31, 0.73, p));
    });
    // Two halves of a single flip. The last phone and first poster share
    // one centre and one vertical dimension at the edge-on frame.
    const mid = Math.min(phone.offsetHeight, page.h) * 0.83;
    clip(cveTop - h, cveTop, (p) => {
      const u = ease(0.025, 0.945, p),
        front = Math.min(1, 2 * u),
        back = Math.max(0, 2 * u - 1);
      const turn = 90 * front;
      const lift = Math.sin(u * Math.PI) * h * 0.038;
      set(
        shot,
        "--front",
        u === 0
          ? "none"
          : move(flipX * u, flipY * u - lift) +
              " perspective(1450px) rotateY(" +
              n(-turn) +
              "deg) rotate(" +
              n(-front * 4) +
              "deg) scale(" +
              n(mix(1, mid / phone.offsetHeight, front)) +
              ")",
      );
      set(shot, "--front-visible", u >= 0.5 ? "hidden" : "visible");
      set(work, "--wheel-out", 1 - ease(0, 0.36, p));
      set(
        deck,
        "--back",
        u === 1
          ? "none"
          : move(-flipX * (1 - u), -flipY * (1 - u) - lift) +
              " perspective(1450px) rotateY(" +
              n(90 * (1 - back)) +
              "deg) scale(" +
              n(mix(mid / page.h, 1, back)) +
              ")",
      );
      set(deck, "visibility", u < 0.5 ? "hidden" : "visible");
      set(deck, "--stack-in", ease(0.63, 0.96, p));
      set(research, "--research-in", ease(0.69, 0.93, p));
    });
    clip(skillsTop - h, skillsTop, (p) => {
      const cut = ease(0.055, 0.43, p);
      const edge = 100 * cut;
      set(deck, "translate", cut === 0 ? "none" : "0 " + px(cut * h * 0.25));
      set(deck, "rotate", cut === 0 ? "none" : n(-cut * 12) + "deg");
      set(deck, "pointer-events", p > 0.22 ? "none" : "auto");
      set(deck, "--paper-out", 1 - ease(0.22, 0.425, p));
      set(
        deck,
        "clip-path",
        cut === 0
          ? "none"
          : "polygon(-45% " +
              n(edge - 23) +
              "%,14% " +
              n(edge + 3) +
              "%,33% " +
              n(edge - 4) +
              "%,57% " +
              n(edge + 7) +
              "%,78% " +
              n(edge - 2) +
              "%,140% " +
              n(edge + 18) +
              "%,140% 155%,-45% 155%)",
      );
      set(research, "--research-out", 1 - ease(0, 0.335, p));
    });
    // Delay the title just long enough for the uncoiling line to pass the letters.
    clip(storyTop - h, storyTop, (p) =>
      set(story, "--map-in", ease(0.48, 0.78, p)),
    );

    // The last point on the measured map grows into an actual pen line
    // across the gutter. Its endpoint is on the paper above the portrait.
    const tipX = journal.x + journal.w * (screen <= 760 ? 0.43 : 0.24),
      tipY = journal.y + Math.min(24, journal.h * 0.03);
    const gap = aboutTop - edge.end;
    thread.setAttribute(
      "d",
      [
        "M",
        edge.x,
        -gap,
        "C",
        edge.x,
        -gap * 0.45,
        screen * 0.69,
        -gap * 0.3,
        screen * 0.58,
        0,
        "S",
        tipX - 108,
        tipY - 80,
        tipX - 31,
        tipY + 8,
      ].join(" "),
    );
    stamp.setAttribute(
      "transform",
      "translate(" +
        tipX +
        " " +
        tipY +
        ") rotate(-11) scale(" +
        Math.min(1.4, screen / 630) +
        ")",
    );
    clip(edge.end - h * 0.625, aboutTop + tipY - h * 0.295, (p) => {
      set(thread, "stroke-dashoffset", 1 - ease(0, 0.77, p));
      set(doodle, "stroke-dashoffset", 1 - ease(0.69, 1, p));
      set(book, "--open-book", ease(0.23, 0.87, p));
    });
    // Two rules on the lower margin become the same rails the train runs on.
    const lineWidth = (journal.w * 0.76) / railFrame.w;
    clip(Math.max(aboutTop, trainTop - h), trainTop, (p) => {
      const u = ease(0.03, 0.81, p);
      const scale = mix(lineWidth, 1, u),
        y = mix(0.39, 1, u);
      const x = ((journal.cx - railFrame.cx) / trackUnit) * (1 - u);
      if (u === 1) track.removeAttribute("transform");
      else
        track.setAttribute(
          "transform",
          "translate(" +
            n(660 + x) +
            " " +
            n(306 - (distance * (1 - u)) / trackUnit) +
            ") scale(" +
            n(scale) +
            " " +
            n(y) +
            ") translate(-660 -306)",
        );
      set(track, "opacity", 0.42 + 0.58 * u);
      set(track, "--timber", ease(0.31, 0.77, p));
      set(journey, "--rail-in", ease(0.56, 0.9, p));
      set(journey, "--journey-in", ease(0.54, 0.8, p));
    });
    // Keep the original express on its own track while the hobby title
    // is written behind it. Each real illustration has its own reveal.
    clip(playTop - h, playTop, (p) => {
      const t = ease(0.04, 0.68, p);
      depart.setAttribute("transform", "translate(" + n(1530 * t * t) + " 0)");
      set(rail, "translate", p === 0 ? "none" : "0 " + px(h * 0.28 * t));
      set(journey, "--journey-out", 1 - ease(0, 0.195, p));
      set(journey, "--rail-out", 1 - ease(0.49, 0.705, p));
      set(hobbies, "--sport", ease(0.55, 0.77, p));
      set(hobbies, "--title-wipe", n(105 * (1 - ease(0.185, 0.685, p))) + "%");
    });
    clip(
      playTop + panelBox.y - h * 0.98,
      Math.min(endY, playTop + panelBox.y - h * 0.26),
      (p) => {
        set(panels, "--spread", p);
      },
    );
    // The plane flies from the last panel to the existing mail link. The
    // measured path is shared by the drawing and the plane itself.
    if (unit > 0) {
      const right = (screen * 0.954 - landing.left) / unit;
      const start = (launchY - planeTop) / unit;
      const x = (screen * 0.78 - landing.left) / unit;
      const bend = (mailTop - planeTop) / unit;
      const line = [
        "M",
        x,
        start,
        "C",
        right,
        start + 48,
        right,
        bend - 25,
        right,
        bend + 110,
        "C",
        right,
        bend * 0.28,
        Math.max(370, right - 90),
        -99,
        290,
        56,
        "C240 54 210 -9 163 17 S166 68 169 36 S104 22 46 58",
      ].join(" ");
      trail.setAttribute("d", line);
      const length = trail.getTotalLength();
      const samples = Array.from({ length: 181 }, (_, i) =>
        trail.getPointAtLength((length * i) / 180),
      );
      const pathPoints = samples.map((point) => n(point.x) + " " + n(point.y));
      const from = launchY - h * 0.92,
        to = Math.min(endY, planeTop - h * 0.39);
      clip(from, to, (p) => {
        const u = ease(0, 1, p),
          i = Math.min(179, Math.floor(u * 180)),
          local = u * 180 - i;
        const prev = samples[i],
          next = samples[i + 1];
        const angle =
          (Math.atan2(next.y - prev.y, next.x - prev.x) * 180) / Math.PI - 151;
        const scale =
          1 +
          (1 - ease(0.64, 0.97, p)) * Math.max(0, Math.min(3, 1.2 / unit - 1));
        const rotate =
          (angle < -180 ? angle + 360 : angle) * (1 - ease(0.84, 1, p));
        if (p === 1) plane.removeAttribute("transform");
        else
          plane.setAttribute(
            "transform",
            "translate(" +
              n(mix(prev.x, next.x, local)) +
              " " +
              n(mix(prev.y, next.y, local)) +
              ") rotate(" +
              n(rotate) +
              ") scale(" +
              n(scale) +
              ") translate(-36 -55)",
          );
        set(plane, "opacity", ease(0, 0.1, p));
        const tail = Math.max(
          0,
          i - Math.floor(180 * Math.min(1, 480 / length)),
        );
        trail.setAttribute(
          "d",
          p === 1
            ? originalTrail
            : "M" +
                pathPoints.slice(tail, i + 1).join(" L") +
                " L" +
                n(mix(prev.x, next.x, local)) +
                " " +
                n(mix(prev.y, next.y, local)),
        );
        set(trail, "opacity", ease(0.04, 0.18, p));
      });
    }
    draw();
  }
  const observer = new ResizeObserver(measure);
  for (const section of [
    document.body,
    work,
    research,
    skills,
    story,
    book,
    journey,
    hobbies,
    footer,
  ])
    observer.observe(section);
  measure();
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", measure);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", queue);
    window.removeEventListener("resize", measure);
    for (const [el, keys] of touched)
      for (const key of keys) el.style.removeProperty(key);
    wave.setAttribute("d", originalWave);
    for (const el of [track, depart, plane]) el.removeAttribute("transform");
    trail.setAttribute("d", originalTrail);
  };
}
