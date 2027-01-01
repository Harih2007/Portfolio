import { useEffect } from "react";
import { Walker } from "./map";
import { box, ease, mix, railOffset, routeEdge, tunnelEnd } from "./passage";
import { sound } from "./foley";
import { requestPaint } from "./scroll";

type Box = ReturnType<typeof box>;
type Layout = {
  screen: number;
  h: number;
  workTop: number;
  cveTop: number;
  storyTop: number;
  trainTop: number;
  skillsTop: number;
  playTop: number;
  aboutTop: number;
  mailTop: number;
  endY: number;
  rim: Box;
  page: Box;
  railFrame: Box;
  journal: Box;
  panelBox: Box;
  edge: ReturnType<typeof routeEdge>;
};

type Action =
  | "wave"
  | "fly"
  | "explore"
  | "inspect"
  | "walk"
  | "board"
  | "stars"
  | "play"
  | "write"
  | "post"
  | "home";
const cues = {
  fly: "flight",
  explore: "wood",
  inspect: "paper",
  walk: "pencil",
  stars: "preview",
  play: "hit",
  write: "pencil",
  post: "paper",
  home: "stamp",
} as const;
const get = (selector: string) =>
  document.querySelector<HTMLElement>(selector)!;

// All positions are in viewport pixels at the soles of the boots. At the
// path and carriage the local SVG takes over so the scenery can occlude him.
export function planRoute({
  screen: w,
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
}: Layout) {
  const pal = get(".traveller");
  const wake = get(".slipstream");
  const walker = get(".route .traveler");
  const passenger = get(".train .boarding");
  const note = box(get(".scroll-note"), get("#home"));
  const title = box(get("#hobbies h2"), get("#hobbies"));
  const word = box(get(".end"), get("#contact"));
  const small = w <= 760;
  const s = Math.max(0.74, Math.min(1.58, w / 1020 + 0.16, h / 530));
  const unit = railFrame.w / 1320;
  const zoom = w <= 720 && innerHeight > innerWidth ? 1.37 : 1;
  const walkStart = edge.start - h * 0.61,
    walkEnd = edge.end - h * 0.61;
  const tunnel = skillsTop - h * (1 - tunnelEnd);
  const titleY = playTop + title.y + title.h * 0.04;
  const panelsEnd = playTop + panelBox.y + panelBox.h;
  const pageTop = aboutTop + journal.y;
  const pageBottom = pageTop + journal.h;
  const docHeight = endY + innerHeight;
  const finish = mailTop + word.y + word.h * 0.025;
  const anchor = (x: number, y: number, size = s) => ({ x, y, size });
  const hello = anchor(note.x + note.h * 0.5, note.cy + 20 * s, s);
  const wheel = anchor(
    rim.x + rim.w * (small ? 0.085 : 0.117),
    rim.y + rim.w * (small ? 0.075 : 0.105),
    s,
  );
  const poster = anchor(
    Math.max(24 * s, page.x - s * 29),
    page.y + page.h * 0.99,
    s,
  );
  const crossing = anchor(edge.x, h * 0.61, edge.scale);
  const platform = anchor(
    railFrame.x + (32 + zoom * 727) * unit,
    railFrame.y + 296 * unit,
    zoom * unit * 1.52,
  );
  const star = anchor(
    railFrame.x + 1150 * unit,
    railFrame.y + 59 * unit + h * (railOffset(tunnelEnd) - tunnelEnd),
    0.12,
  );
  const skills = anchor(
    w * (small ? 0.106 : 0.118),
    h * (small ? 0.167 : 0.213),
    s,
  );
  const games = anchor(w * 0.891, titleY - playTop, s);
  const margin = Math.max(23 * s, Math.min(journal.x - 20 * s, w * 0.09));
  const reader = anchor(margin, h * 0.46, small ? s * 0.84 : s);
  let prevY = NaN,
    prevAction: Action | undefined,
    prevPose = "",
    lastCue = -Infinity;
  let facingLeft = pal.dataset.facing === "left";
  function place(point: typeof hello, action: Action, left = false, tilt = 0) {
    const { x, y, size } = point;
    if (prevAction !== action) {
      const now = performance.now();
      if (
        prevAction &&
        action in cues &&
        Math.abs(scrollY - prevY) < h * 0.09 &&
        now - lastCue > 320 &&
        !pal.hasAttribute("data-returning")
      ) {
        sound(cues[action as keyof typeof cues], (x / w - 0.5) * 0.85);
        lastCue = now;
      }
      walker.style.visibility = action === "walk" ? "visible" : "hidden";
      passenger.style.visibility = action === "board" ? "visible" : "hidden";
      pal.dataset.act = action;
      prevAction = action;
    }
    if (action === "walk" || action === "board") return;
    if (left !== facingLeft) {
      pal.dataset.facing = left ? "left" : "right";
      facingLeft = left;
    }
    const pose =
      "translate3d(" +
      x.toFixed(2) +
      "px," +
      y.toFixed(2) +
      "px,0) rotate(" +
      tilt.toFixed(2) +
      "deg) scale(" +
      size.toFixed(3) +
      ")";
    if (pose !== prevPose) {
      pal.style.transform = pose;
      prevPose = pose;
    }
  }
  function soar(
    from: typeof hello,
    to: typeof hello,
    t: number,
    lift: number,
    lean = false,
  ) {
    const arc = Math.sin(t * Math.PI);
    wake.style.opacity = (
      0.62 *
      arc *
      ease(70, 156, (lean ? w - from.x : from.x) / s)
    ).toFixed(2);
    place(
      anchor(
        mix(from.x, to.x, t),
        mix(from.y, to.y, t) - lift * arc,
        mix(from.size, to.size, t) * (1 - 0.13 * arc),
      ),
      "fly",
      lean,
      (lean ? -1 : 1) * (t - 0.5) * 31 * arc,
    );
  }
  function paint(y: number) {
    const returnY = Number(pal.dataset.returning);
    if (returnY) {
      if (y > 1) {
        const t = 1 - y / returnY,
          arc = Math.sin(Math.PI * t);
        const liftOff = anchor(word.x + word.w * 0.654, finish - returnY, s);
        const dest = anchor(hello.x, Math.min(hello.y, h - 42));
        return soar(
          liftOff,
          anchor(dest.x - w * 0.43 * arc, dest.y),
          t,
          h * 0.36,
          t < 0.5,
        );
      }
      delete pal.dataset.returning;
      sound("paper");
    }
    if (y <= Math.max(2, workTop - h))
      return place(anchor(hello.x, hello.y - y), "wave");
    if (y < workTop)
      return soar(
        anchor(hello.x, hello.y - Math.max(2, workTop - h)),
        wheel,
        ease(workTop - h, workTop, y),
        0.118 * h,
        true,
      );
    if (y <= cveTop - h) {
      const t = ease(workTop, cveTop - h, y);
      const step = Math.sin(t * Math.PI);
      return place(
        anchor(wheel.x + rim.w * 0.033 * step, wheel.y - rim.w * 0.026 * step),
        "explore",
        false,
        -6 * step,
      );
    }
    if (y < cveTop)
      return soar(
        wheel,
        poster,
        ease(cveTop - h, cveTop, y),
        h * 0.072,
        poster.x < wheel.x,
      );
    if (y <= storyTop - h) {
      const t = ease(cveTop, storyTop - h, y);
      const lift = Math.sin(Math.PI * t);
      return place(
        anchor(poster.x, poster.y - page.h * 0.19 * lift),
        "inspect",
        false,
        4 * lift,
      );
    }
    if (y < walkStart) {
      const exit = anchor(small ? 30 : 0.105 * w, 0.39 * h, s * 0.85);
      const corner = mix(storyTop - h, walkStart, 0.54);
      if (y < corner)
        return soar(
          poster,
          exit,
          ease(storyTop - h, corner, y),
          0.053 * h,
          true,
        );
      return soar(exit, crossing, ease(corner, walkStart, y), 0.022 * h);
    }
    if (y < walkEnd) return place(crossing, "walk");
    if (y < trainTop) {
      const corner = mix(walkEnd, trainTop, 0.46);
      const turn = anchor(0.055 * w, 0.43 * h, s * 0.8);
      if (y < corner)
        return soar(crossing, turn, ease(walkEnd, corner, y), 0.058 * h, true);
      return soar(turn, platform, ease(corner, trainTop, y), h * 0.073);
    }
    if (y <= tunnel) return place(platform, "board");
    if (y < skillsTop)
      return soar(star, skills, ease(tunnel, skillsTop, y), 0.085 * h, true);
    if (y <= playTop - h) {
      const t = ease(skillsTop, playTop - h, y);
      return place(
        anchor(skills.x, skills.y + Math.sin(Math.PI * t) * h * 0.06),
        "stars",
      );
    }
    if (y < playTop)
      return soar(skills, games, ease(playTop - h, playTop, y), 0.035 * h);
    // Follow the outside edge while a panel opens. Cross through the
    // gutter between the last panel and the top sheet of the notebook.
    const leave = Math.max(playTop, panelsEnd - h * 0.62);
    const reach = Math.max(leave + 1, pageTop - h * 0.4);
    const perch = (v: number) => {
      const t = ease(playTop, playTop + h * 0.24, v);
      return anchor(
        mix(games.x, w - 23 * s, t),
        mix(games.y, Math.max(0.25 * h, games.y), t),
        mix(s, 0.83 * s, t),
      );
    };
    if (y <= leave) return place(perch(y), "play", true);
    if (y < reach)
      return soar(perch(leave), reader, ease(leave, reach, y), -0.09 * h, true);
    endY = docHeight - innerHeight;
    const startMail = Math.min(pageBottom - 0.58 * h, endY - 0.49 * h);
    if (y < startMail) return place(reader, "write");
    const letter = anchor(0.91 * w, h * 0.24, s);
    const stamped = mix(startMail, endY, 0.5);
    if (y < stamped)
      return soar(reader, letter, ease(startMail, stamped, y), h * 0.105);
    const turn = mix(stamped, endY, 0.37);
    if (y < turn) return place(letter, "post", true);
    const landing = anchor(word.x + word.w * 0.654, finish - y, s);
    if (y < endY - 1)
      return soar(letter, landing, ease(turn, endY, y), h * 0.062, true);
    place(landing, "home", true);
  }
  return (y: number) => {
    paint(y);
    prevY = y;
  };
}

export function Traveller() {
  useEffect(() => {
    const actor = get(".traveller");
    const figure = get(".travel-pose");
    const sites = ["#work", "#research"].map(get);
    const hobbies = get("#hobbies");
    let hop: Animation | undefined;
    function respond() {
      if (
        !document.documentElement.classList.contains("moving-art") ||
        actor.hasAttribute("data-returning") ||
        document.hidden
      )
        return;
      if (
        !["inspect", "explore", "stars", "play", "post"].includes(
          actor.dataset.act || "",
        )
      )
        return;
      hop?.cancel();
      hop = figure.animate(
        [
          { transform: "none" },
          { transform: "scale(1.08,.87)", offset: 0.16 },
          { transform: "translateY(-8px) rotate(-6deg)", offset: 0.47 },
          { transform: "scale(1.04,.96)", offset: 0.85 },
          { transform: "none" },
        ],
        { duration: 435, easing: "ease-in-out" },
      );
    }
    function pick(e: Event) {
      if ((e.target as Element).closest(".planet button,.write-note"))
        respond();
    }
    function interrupt() {
      if (!actor.hasAttribute("data-returning")) return;
      delete actor.dataset.returning;
      requestPaint();
    }
    const observer = new MutationObserver(() => {
      actor.dataset.hobby = hobbies.dataset.hobby;
      respond();
    });
    actor.dataset.hobby = hobbies.dataset.hobby;
    observer.observe(hobbies, {
      attributes: true,
      attributeFilter: ["data-hobby"],
    });
    sites.forEach((site) => site.addEventListener("hari:step", respond));
    window.addEventListener("hari:stamped", respond);
    document.addEventListener("click", pick);
    window.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("pointerdown", interrupt, { passive: true });
    window.addEventListener("keydown", interrupt);
    return () => {
      hop?.cancel();
      observer.disconnect();
      sites.forEach((site) => site.removeEventListener("hari:step", respond));
      window.removeEventListener("hari:stamped", respond);
      document.removeEventListener("click", pick);
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("pointerdown", interrupt);
      window.removeEventListener("keydown", interrupt);
    };
  }, []);
  return (
    <div aria-hidden="true" className="traveller in-view">
      <svg
        viewBox="-48 -80 108 104"
        width="108"
        height="104"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse
          className="shoe-shadow"
          cy="1"
          rx="17"
          ry="2"
          fill="currentColor"
          opacity=".16"
        />
        <g className="travel-pose">
          <g className="glider" stroke="#28211b" strokeWidth="1.65">
            <path
              className="slipstream"
              d="M-45 10C-72 13 -80 -16 -64 -12S-79 29 -129 5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeDasharray="3 5"
            />
            <path fill="#fffaf0" d="M-35 -1L45 -9L-14 14L-13 6Z" />
            <path fill="#dfd5bf" d="M-13 6L45 -9L-14 14Z" />
            <path fill="#fffdf9" d="M45 -9L-2 16L-10 7Z" />
            <path stroke="currentColor" d="M-42 6l18 -1M-33 11h9M-45 -6h5" />
          </g>
          <Walker props />
          <path
            className="twinkle"
            stroke="currentColor"
            strokeWidth="1.7"
            d="M31 -67q1 9 8 9q-7 0 -8 8q-1 -8 -7 -8q6 0 7 -9ZM43 -51v7M40 -48h6"
          />
        </g>
      </svg>
    </div>
  );
}
