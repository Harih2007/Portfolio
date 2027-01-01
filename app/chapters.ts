import { clamp, onScrollFrame } from "./scroll";
import { box, ease, mix, railOffset, ribbonExit, routeEdge } from "./passage";
import { planRoute } from "./traveller";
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
  const touched = new Map<Art, Map<string, string>>();
  function set(node: Art, property: string, value: string | number) {
    let keys = touched.get(node);
    if (!keys) {
      keys = new Map();
      touched.set(node, keys);
    }
    const next = typeof value === "number" ? n(value) : value;
    if (keys.get(property) === next) return;
    keys.set(property, next);
    node.style.setProperty(property, next);
  }
  const clips: {
    from: number;
    to: number;
    last: number;
    paint: (p: number) => void;
  }[] = [];
  function clip(from: number, to: number, paint: (p: number) => void) {
    clips.push({ from, to: Math.max(from + 1, to), last: -1, paint });
  }
  let follow: (y: number) => void = () => {};
  function draw(y: number) {
    follow(y);
    for (const clip of clips) {
      const p = clamp((y - clip.from) / (clip.to - clip.from));
      if (p === clip.last) continue;
      clip.last = p;
      clip.paint(p);
    }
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
      ribbonTop = stage.offsetTop + (parseFloat(css.top) || 0);
    const sx = 1440 / Math.max(1, parseFloat(css.width)),
      sy = 220 / Math.max(1, parseFloat(css.height));
    const center = (rim.cx - left) * sx,
      rx = (rim.w * sx) / 2,
      ry = (rim.w * sy) / 2;
    const apex = workTop + rim.y - ribbonTop;
    const sourceY =
      rim.y +
      phone.offsetTop +
      phone.offsetHeight -
      arc.getBoundingClientRect().height;
    const flipX = page.cx - rim.cx,
      flipY = h + page.cy - sourceY;
    const edge = routeEdge(road);
    const trainStage = journey.firstElementChild as HTMLElement;
    const railFrame = box(rail, trainStage);
    const trackUnit = railFrame.w / 1320;
    const railStart = railFrame.y + 306 * trackUnit;
    const panelBox = box(panels, hobbies);
    const landing = air.getBoundingClientRect();
    const unit = landing.width / 300;
    const planeTop = landing.top + scrollY;
    const endY = Math.max(
      0,
      document.documentElement.scrollHeight - innerHeight,
    );
    const launchY = aboutTop + journal.y + journal.h - 16;
    const route = planRoute({
      screen,
      h,
      workTop,
      cveTop,
      storyTop,
      trainTop,
      skillsTop,
      playTop,
      aboutTop,
      mailTop,
      endY,
      rim,
      page,
      railFrame,
      journal,
      panelBox,
      edge,
    });
    follow = route.follow;
    clips.length = 0;
    // Let the printed text leave before curving the ribbon. Changing the
    // textPath geometry while it is typesetting is expensive on mobile.
    let lastBend = -1;
    clip(workTop - h, workTop, (p) => {
      const travel = ease(0.045, 0.755, p);
      const u = ease(ribbonExit, 0.755, p),
        thin = ease(0.5, 0.8, p);
      set(type, "opacity", 1 - ease(0.105, ribbonExit, p));
      set(type, "display", p >= ribbonExit ? "none" : "inline");
      if (u === 0 && lastBend !== u) wave.setAttribute("d", originalWave);
      else if (u !== lastBend && p < 0.84) {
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
      if (p < 0.84) lastBend = u;
      set(ribbon, "transform", p === 0 ? "none" : move(0, apex * travel));
      set(ribbon, "opacity", 1 - ease(0.665, 0.81, p));
      set(ribbon, "visibility", p >= 0.81 ? "hidden" : "visible");
      set(bands[1].node, "opacity", 1 - ease(0.18, ribbonExit, p));
      set(bands[1].node, "display", p >= ribbonExit ? "none" : "inline");
      for (const { node, width } of bands)
        set(node, "stroke-width", width * (1 - thin * 0.97));
      set(stage, "--hero-exit", 1 - ease(0.52, 0.875, p));
      set(stage, "--asides", 1 - ease(0.075, 0.31, p));
      set(work, "--work-title", ease(0.69, 0.87, p));
      set(wheel, "--details-in", ease(0.76, 0.91, p));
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
    const phoneHeight = phone.offsetHeight;
    const mid = Math.min(phoneHeight, page.h) * 0.9;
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
              n(mix(1, mid / phoneHeight, front)) +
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
    // Each fleck leaves the cutting edge, curls through the plane's wake,
    // then transfers its ink to a letter or the route's first segment.
    const letters = [...story.querySelectorAll<HTMLElement>(".hand-title i")];
    const targets = letters.map((letter) => box(letter, story));
    const leader = at<SVGPathElement>(".ink-leader"),
      pinDot = at<SVGCircleElement>(".ink-stop");
    const top = targets[0].y + targets[0].h + 6;
    const start = targets[4].cx;
    const base = edge.start - storyTop;
    const span = Math.min(1, route.arrival);
    const pathX = (t: number) => mix(start, edge.x, ease(0, 1, t));
    const pathY = (t: number) => mix(top, base, t);
    leader.setAttribute(
      "d",
      `M${start} ${top} C${start} ${pathY(1 / 3)} ${edge.x} ${pathY(2 / 3)} ${edge.x} ${base}`,
    );
    pinDot.setAttribute("cx", String(edge.x));
    pinDot.setAttribute("cy", String(base));
    const flecks = [
      ...story.querySelectorAll<SVGPathElement>(".paper-ink"),
    ].map((node, i) => {
      const lane = i % letters.length;
      const trail = i >= letters.length * 2;
      const q = trail
        ? (i - 2 * letters.length) / 11
        : lane / (letters.length - 1);
      const birth = 0.058 + (0.3 * ((i * 13) % 32)) / 31;
      const cut = ease(0.055, 0.43, birth);
      const dx = Math.sin(2.4 * i + 0.9) * page.w * 0.41;
      const dy = page.h * (cut - 0.5);
      const a = (-cut * Math.PI) / 15;
      const end = trail
        ? (0.755 + q * 0.23) * span
        : (0.555 + 0.17 * q + 0.02 * Math.floor(i / 10)) * span;
      return {
        node,
        i,
        secondary: !trail && i >= letters.length,
        cos: Math.cos(i * 2.4),
        sin: Math.sin(i * 2.4),
        birth,
        meet: mix(birth, end, 0.43),
        end,
        x: page.cx + dx * Math.cos(a) - dy * Math.sin(a),
        y: page.cy - h + dx * Math.sin(a) + dy * Math.cos(a) + cut * h * 0.25,
        tx: trail ? pathX(q) : targets[lane].cx,
        ty: trail ? pathY(q) : targets[lane].cy,
        size: (screen < 700 ? 0.7 : 1) * (0.81 + (i % 4) * 0.16),
      };
    });
    clip(storyTop - h, storyTop, (p) => {
      const cut = ease(0.055, 0.43, p);
      const edge = 100 * cut;
      const time = p / span;
      const landing = ease(0.735, 0.99, time);
      set(leader, "stroke-dashoffset", 1 - landing);
      set(leader, "opacity", ease(0.73, 0.76, time));
      set(pinDot, "opacity", ease(0.95, 1, time));
      letters.forEach((letter, i) => {
        const ink = ease(0.515 + i * 0.019, 0.602 + i * 0.019, time);
        set(letter, "opacity", 0.16 * ease(0.31, 0.5, time) + 0.84 * ink);
        set(
          letter,
          "transform",
          ink === 1 ? "none" : move(0, (1 - ink) * targets[i].h * 0.09),
        );
      });
      const plane = route.flight(p);
      const compact =
        document.documentElement.classList.contains("lightweight");
      const spin = p * 12,
        cos = Math.cos(spin),
        sin = Math.sin(spin);
      const sway = Math.min(screen * 0.086, 96),
        lift = Math.min(h * 0.063, 52);
      for (const f of flecks) {
        // Keep one fleck for each letter and the full connecting stroke.
        if (p <= f.birth || p >= f.end || (compact && f.secondary)) {
          set(f.node, "opacity", 0);
          continue;
        }
        const inWake = ease(f.birth, f.meet, p),
          out = ease(f.meet, f.end, p);
        const alpha =
          ease(f.birth, f.birth + 0.038, p) * (1 - ease(0.82, 1, out));
        set(f.node, "opacity", alpha);
        if (!alpha) continue;
        const swirl = inWake * (1 - out);
        const phase = f.i * 2.4 + spin;
        const x =
          mix(mix(f.x, plane.x - plane.size * 34, inWake), f.tx, out) +
          swirl * (f.cos * cos - f.sin * sin) * sway;
        const y =
          mix(mix(f.y, plane.y - (1 - p) * h, inWake), f.ty, out) +
          swirl * (f.sin * cos + f.cos * sin) * lift;
        set(
          f.node,
          "transform",
          move(x, y) +
            " rotate(" +
            n(phase) +
            "rad) scale(" +
            n(f.size * (1 - 0.47 * out)) +
            ")",
        );
      }
      set(deck, "--char-edge", px((cut - 0.5) * page.h));
      set(deck, "--char-ink", ease(0, 0.08, cut) * (1 - ease(0.85, 1, cut)));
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

    const tails = [...story.querySelectorAll<SVGPathElement>(".station-line")];
    const bottom = edge.end - storyTop;
    const side = screen * 0.038;

    // The route splits and joins the actual rails at the left edge of the train.
    const edgeY = trainTop - storyTop;
    const joinX = railFrame.x + railFrame.w * 0.18;
    tails.forEach((line, i) => {
      const y = edgeY + railStart + (i ? 4 : -4) * trackUnit;
      const x = side + (i ? -4 : 4);
      line.setAttribute(
        "d",
        [
          "M",
          edge.x,
          bottom,
          "C",
          edge.x,
          bottom + (edgeY - bottom) * 0.64,
          x,
          bottom + (edgeY - bottom) * 0.42,
          x,
          edgeY,
          "V",
          y - 56,
          "Q",
          x,
          y,
          x + 56,
          y,
          "H",
          joinX,
        ].join(" "),
      );
    });
    clip(edge.end - h * 0.61, trainTop, (p) => {
      const u = ease(0.41, 0.91, p);
      tails.forEach((line) => {
        set(line, "stroke-dashoffset", 1 - ease(0, 0.51, p));
        set(line, "opacity", 1 - ease(0.62, 0.88, p));
      });
      const scale = 0.001 + 0.999 * u;
      track.setAttribute(
        "transform",
        "translate(" + n(238 * (1 - scale)) + " 0) scale(" + n(scale) + " 1)",
      );
      set(track, "opacity", ease(0.4, 0.55, p));
      set(track, "--timber", ease(0.51, 0.86, p));
      set(journey, "--rail-in", ease(0.52, 0.95, p));
      set(journey, "--journey-in", ease(0.45, 0.84, p));
    });

    // Leave the track in place until the rear axle clears the tunnel.
    clip(skillsTop - h, skillsTop, (p) => {
      const lift = railOffset(p);
      set(trainStage, "transform", lift === 0 ? "none" : move(0, lift * h));
      set(journey, "--journey-out", 1 - ease(0, 0.23, p));
      set(journey, "--rail-out", 1 - ease(0.385, 0.57, p));
    });

    clip(playTop - h, playTop, (p) => {
      set(hobbies, "--sport", ease(0.52, 0.79, p));
      set(hobbies, "--title-wipe", n(106 * (1 - ease(0.26, 0.74, p))) + "%");
    });
    clip(
      playTop + panelBox.y - h * 0.99,
      Math.min(playTop, playTop + panelBox.y - h * 0.42),
      (p) => {
        set(panels, "--spread", ease(0, 0.98, p));
      },
    );

    // Each panel turns on its spine as the notebook opens below it.
    const tipX = journal.x + journal.w * (screen <= 760 ? 0.43 : 0.24);
    const tipY = journal.y + Math.min(24, journal.h * 0.03);
    const gap = aboutTop - (playTop + panelBox.y + panelBox.h);
    thread.setAttribute(
      "d",
      [
        "M",
        panelBox.cx,
        -gap,
        "C",
        panelBox.cx,
        -gap * 0.2,
        tipX + 72,
        -gap * 0.6,
        tipX + 42,
        8,
        "S",
        tipX + 92,
        tipY - 3,
        tipX + 32,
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
    clip(aboutTop - gap - h * 0.54, aboutTop + tipY - h * 0.23, (p) => {
      set(panels, "--close-pages", ease(0.18, 0.82, p));
      set(thread, "stroke-dashoffset", 1 - ease(0.04, 0.77, p));
      set(doodle, "stroke-dashoffset", 1 - ease(0.67, 1, p));
      set(book, "--open-book", ease(0.15, 0.93, p));
    });
    clip(launchY - h * 0.8, launchY - h * 0.34, (p) =>
      set(book, "--signed", ease(0, 1, p)),
    );
    // The plane flies from the notebook to the existing mail link. The
    // measured path is shared by the drawing and the plane itself.
    if (unit > 0) {
      const right = (screen * 0.954 - landing.left) / unit;
      const start = (launchY - planeTop) / unit;
      const x = (journal.x + journal.w * 0.85 - landing.left) / unit;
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
    draw(scrollY);
  }
  let resizeFrame = 0;
  let previousWidth = innerWidth;
  function widthChanged() {
    // Mobile browser chrome can resize every frame without changing svh geometry.
    if (previousWidth === innerWidth) return;
    previousWidth = innerWidth;
    resize();
  }
  function resize() {
    if (!resizeFrame)
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0;
        measure();
      });
  }
  const observer = new ResizeObserver(resize);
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
  const unsubscribe = onScrollFrame(draw);
  window.addEventListener("resize", widthChanged);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(resizeFrame);
    unsubscribe();
    window.removeEventListener("resize", widthChanged);
    for (const [el, keys] of touched)
      for (const key of keys.keys()) el.style.removeProperty(key);
    wave.setAttribute("d", originalWave);
    for (const el of [track, plane]) el.removeAttribute("transform");
    trail.setAttribute("d", originalTrail);
    for (const art of [at(".route .traveler"), at(".train .boarding")])
      art.style.removeProperty("visibility");
    at(".sign-off path").style.removeProperty("stroke-dashoffset");
    at(".end").removeAttribute("data-landed");
    at(".traveller").removeAttribute("data-bare");
    delete at(".traveller").dataset.act;
    delete at(".traveller").dataset.returning;
    for (const key of ["opacity", "transform"])
      at(".end .hat").style.removeProperty(key);
  };
}
