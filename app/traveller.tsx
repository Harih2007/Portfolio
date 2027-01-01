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

// Pointer reactions read the last painted position without measuring the SVG.
const marker = { x: 0, y: 0 };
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
  const hat = get(".end .hat");
  const signature = get(".sign-off path");
  const ending = get(".end");
  const wake = get(".slipstream");
  const walker = get(".route .traveler");
  const passenger = get(".train .boarding");
  const note = box(get(".scroll-note"), get("#home"));
  const title = box(get("#hobbies h2"), get("#hobbies"));
  const word = box(get(".end"), get("#contact"));
  const small = w <= 760 || (w <= 1050 && w / h < 0.91);
  const s = Math.max(0.81, Math.min(1.68, w / 965 + 0.16, h / 485));
  const unit = railFrame.w / 1320;
  const zoom = w <= 720 && innerHeight > innerWidth ? 1.37 : 1;
  const walkStart = edge.start - h * 0.61,
    walkEnd = edge.end - h * 0.61;
  const tunnel = skillsTop - h * (1 - tunnelEnd);
  const titleY = playTop + title.y + title.h * (small ? 0.04 : 0.16);
  const panelsEnd = playTop + panelBox.y + panelBox.h;
  const pageTop = aboutTop + journal.y;
  const pageBottom = pageTop + journal.h;
  const docHeight = endY + innerHeight;
  const finish = mailTop + word.y + word.h * 0.015;
  const seatX = word.x + word.w * 0.644;
  const hatScale = Math.min(1, (43 * s) / (word.w * 0.21));
  const offsetX = (0.644 - 0.415) * word.w;
  const offsetY = word.h * 0.295 - (word.w * 0.21 * 89) / 300;
  const anchor = (x: number, y: number, size = s) => ({ x, y, size });
  const hello = anchor(
    note.x + note.h * 0.5,
    note.cy + 20 * s,
    w < 380 && h < 660 ? s * 0.87 : s,
  );
  const wheel = anchor(
    rim.x + rim.w * (small ? 0.136 : 0.17),
    rim.y + rim.w * (small ? 0.073 : 0.117),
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
  const tunnelMouth = anchor(
    railFrame.x + 1140 * unit,
    railFrame.y + 242 * unit + h * (railOffset(tunnelEnd) - tunnelEnd),
    0.55 * s,
  );
  const skills = anchor(
    Math.max(44 * s, w * (small ? 0.106 : 0.118)),
    h * (small ? 0.18 : 0.213),
    s,
  );
  const games = anchor(w * (small ? 0.887 : 0.655), titleY - playTop, s);
  const margin = Math.max(23 * s, Math.min(journal.x - 20 * s, w * 0.09));
  const reader = anchor(margin, h * 0.46, small ? s * 0.84 : s);
  let prevY = NaN,
    prevAction: Action | undefined,
    prevPose = "",
    lastCue = -Infinity;
  let facingLeft = pal.dataset.facing === "left";
  function place(point: typeof hello, action: Action, left = false, tilt = 0) {
    const { x, y, size } = point;
    marker.x = x;
    marker.y = y;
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
      if (pal.dataset.act !== action) pal.dataset.act = action;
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
  // Both the paper plane and the ash sample this same banked turn.
  const arrival = (walkStart - storyTop + h) / h;
  function flight(p: number) {
    const turn = Math.min(0.63, arrival * 0.68);
    const bank = ease(0.11, turn, p);
    const land = ease(turn, arrival, p);
    const away = ease(0, turn, p);
    const right = w - Math.max(w * 0.085, 44 * s);
    return anchor(
      mix(mix(poster.x, right, bank), crossing.x, land),
      mix(
        mix(poster.y, h * 0.43, away) - Math.sin(Math.PI * away) * h * 0.16,
        crossing.y,
        land,
      ),
      mix(mix(s, 0.78 * s, away), crossing.size, land),
    );
  }
  function paint(y: number) {
    const nearEnd = docHeight - innerHeight - y;
    const throwing = ease(0.15 * h, 0, nearEnd);
    if (throwing !== previousThrow) {
      const flight = Math.sin(throwing * Math.PI);
      const landed = throwing >= 0.998;
      ending.toggleAttribute("data-landed", landed);
      if (
        landed &&
        previousThrow >= 0 &&
        previousThrow < 0.998 &&
        !pal.hasAttribute("data-returning")
      )
        sound("paper", -0.12);
      // A slight second lift as the straw brim meets the top of the A.
      const recoil = Math.sin(Math.PI * ease(0.81, 1, throwing));
      const dx = offsetX * (1 - throwing),
        dy =
          (offsetY - 48 * s) * (1 - throwing) -
          flight * Math.min(word.w * 0.08, h * 0.12);
      hat.style.transform =
        "translate3d(" +
        dx.toFixed(1) +
        "px," +
        (dy - recoil * Math.min(6, word.w * 0.008)).toFixed(1) +
        "px,0) rotate(" +
        (throwing * 14 - flight * 34 + recoil * 2.5).toFixed(1) +
        "deg) scale(" +
        mix(hatScale, 1, throwing).toFixed(3) +
        ")";
      hat.style.opacity = String(ease(0, 0.12, throwing));
      pal.toggleAttribute("data-bare", throwing > 0.07);
      previousThrow = throwing;
    }
    const autograph = ease(0.42 * h, 0.11 * h, nearEnd);
    if (autograph !== lastSign) {
      signature.style.strokeDashoffset = String(1 - autograph);
      lastSign = autograph;
    }
    const returnY = Number(pal.dataset.returning);
    if (returnY) {
      if (y > 1) {
        const t = 1 - y / returnY,
          arc = Math.sin(Math.PI * t);
        const liftOff = anchor(seatX, finish - returnY, s);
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
      return place(wheel, "explore");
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
        anchor(poster.x + 6 * lift, poster.y),
        "inspect",
        false,
        4 * lift,
      );
    }
    if (y < walkStart) {
      const p = (y - storyTop + h) / h;
      const turn = Math.min(0.63, arrival * 0.68);
      const bank = ease(turn - 0.075, turn + 0.075, p);
      wake.style.opacity = String(
        0.64 * ease(0.04, 0.21, p) * (1 - ease(turn, arrival, p)),
      );
      return place(
        flight(p),
        "fly",
        p > turn,
        -12 * Math.sin((Math.PI * p) / turn) + bank * 5,
      );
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
      return soar(
        tunnelMouth,
        skills,
        ease(tunnel, skillsTop, y),
        0.095 * h,
        true,
      );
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
    const turn = mix(stamped, endY, 0.21);
    if (y < turn) return place(letter, "post", true);
    const landing = anchor(seatX, finish - y, s);
    const sit = Math.max(turn + 1, endY - 0.15 * h);
    if (y < sit)
      return soar(letter, landing, ease(turn, sit, y), h * 0.065, true);
    place(landing, "home", true);
  }
  let lastSign = -1,
    previousThrow = -1,
    wind = 0;
  function follow(y: number) {
    paint(y);
    if (prevAction === "fly") {
      const next = Math.round(Math.min(15, Math.abs(y - (prevY || 0)) * 0.59));
      if (wind !== next) {
        pal.style.setProperty("--wind", -next + "deg");
        wind = next;
      }
    }
    prevY = y;
  }
  return { follow, flight, arrival };
}

export function Traveller() {
  useEffect(() => {
    const actor = get(".traveller");
    const figure = get(".travel-pose");
    const crank = get(".gearing"),
      arm = get(".traveller .near-arm"),
      head = get(".traveller .look");
    const sites = ["#work", "#research"].map(get);
    const hobbies = get("#hobbies");
    let hop: Animation | undefined;
    let landing: Animation | undefined,
      hatTip: Animation | undefined,
      grinTimer = 0;
    const feet = get(".traveller .walker");
    const straw = get(".traveller .woven");
    const visited = new Set<string>();
    let lastPose = actor.dataset.act;
    let arrived = 0;
    function smile(ms = 650) {
      clearTimeout(grinTimer);
      actor.setAttribute("data-happy", "");
      grinTimer = window.setTimeout(
        () => actor.removeAttribute("data-happy"),
        ms,
      );
    }
    function greet() {
      smile(910);
      if (actor.hasAttribute("data-bare")) return;
      hatTip?.cancel();
      hatTip = straw.animate(
        [
          { transform: "none" },
          { transform: "translateY(1px) rotate(-4deg)", offset: 0.16 },
          { transform: "translateY(-4px) rotate(13deg)", offset: 0.43 },
          { transform: "translateY(0) rotate(-2deg)", offset: 0.83 },
          { transform: "none" },
        ],
        { duration: 670, easing: "ease-in-out" },
      );
    }
    function arrive() {
      const next = actor.dataset.act;
      const prior = lastPose;
      lastPose = next;
      hop?.cancel();
      landing?.cancel();
      hatTip?.cancel();
      actor.removeAttribute("data-happy");
      if (
        !next ||
        next === "fly" ||
        next === "walk" ||
        next === "board" ||
        document.hidden ||
        !document.documentElement.classList.contains("moving-art")
      )
        return;
      const seen = visited.has(next);
      visited.add(next);
      if (prior !== "fly" || actor.hasAttribute("data-returning")) return;
      if (next !== "stars" && next !== "wave") {
        landing = feet.animate(
          [
            { transform: "translateY(-3px) scale(.98,1.04)" },
            { transform: "scale(1.09,.84)", offset: 0.23 },
            { transform: "translateY(-1.8px) scale(.98,1.03)", offset: 0.56 },
            { transform: "none" },
          ],
          { duration: 345, easing: "ease-out" },
        );
      }
      const now = performance.now();
      if (next === "home") smile(1500);
      else if ((seen || next === "wave") && now - arrived > 980) greet();
      arrived = now;
    }
    if (lastPose) visited.add(lastPose);
    const stageObserver = new MutationObserver(arrive);
    stageObserver.observe(actor, {
      attributes: true,
      attributeFilter: ["data-act"],
    });
    function discover() {
      if (
        !document.documentElement.classList.contains("moving-art") ||
        document.hidden ||
        actor.dataset.act === "fly"
      )
        return;
      smile(950);
      respond();
    }
    let turn: Animation | undefined, reach: Animation | undefined;
    let gaze = 0,
      px = 0,
      py = 0;
    function follow(e: PointerEvent) {
      if (
        e.pointerType !== "mouse" ||
        !actor.dataset.act ||
        document.hidden ||
        actor.dataset.act === "fly"
      )
        return;
      px = e.clientX;
      py = e.clientY;
      if (!gaze)
        gaze = requestAnimationFrame(() => {
          gaze = 0;
          const pos = marker;
          const x =
            Math.max(-1, Math.min(1, (px - pos.x) / 180)) *
            (actor.dataset.facing === "left" ? -1 : 1);
          const y = Math.max(-1, Math.min(1, (py - pos.y + 36) / 160));
          head.style.setProperty("--gazeX", x.toFixed(1) + "px");
          head.style.setProperty("--gazeY", (0.8 * y).toFixed(1) + "px");
          head.style.setProperty("--glance", (y * 7).toFixed(1) + "deg");
        });
    }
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
      if (actor.dataset.act === "explore") {
        const timing = { duration: 480, easing: "cubic-bezier(.26,.04,.18,1)" };
        turn?.cancel();
        reach?.cancel();
        turn = crank.animate(
          [{ transform: "rotate(0)" }, { transform: "rotate(180deg)" }],
          timing,
        );
        reach = arm.animate(
          [
            { transform: "rotate(18deg)" },
            { transform: "translate(8px,1px) rotate(42deg)" },
            { transform: "rotate(18deg)" },
          ],
          timing,
        );
        hop = figure.animate(
          [
            { transform: "none" },
            { transform: "rotate(10deg) scaleY(.93)" },
            { transform: "none" },
          ],
          timing,
        );
        return;
      }
      if (actor.dataset.act === "inspect") {
        hop = figure.animate(
          [
            { transform: "none" },
            { transform: "translateX(5px) rotate(9deg)", offset: 0.36 },
            { transform: "none" },
          ],
          { duration: 620, easing: "ease-out" },
        );
        return;
      }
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
    window.addEventListener("hari:stamped", discover);
    document.addEventListener("click", pick);
    document.addEventListener("pointermove", follow, { passive: true });
    window.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("pointerdown", interrupt, { passive: true });
    window.addEventListener("keydown", interrupt);
    return () => {
      hop?.cancel();
      turn?.cancel();
      reach?.cancel();
      cancelAnimationFrame(gaze);
      document.removeEventListener("pointermove", follow);
      observer.disconnect();
      sites.forEach((site) => site.removeEventListener("hari:step", respond));
      window.removeEventListener("hari:stamped", discover);
      stageObserver.disconnect();
      clearTimeout(grinTimer);
      landing?.cancel();
      hatTip?.cancel();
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
        <g
          className="winch"
          fill="var(--paper)"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M-24 1H37M-16 5H26L8 13L-4 5M21 2V-9" fill="none" />
          <circle cx="21" cy="-11" r="9" />
          <g className="gearing">
            <path d="M21 -20V-2M12 -11H30M15 -17L27 -5M27 -17L15 -5" />
            <circle cx="21" cy="-11" r="3" fill="#ecb557" />
          </g>
        </g>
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
          <path
            className="pen-trace"
            d="M9 -8q11 -7 9 1t7 0q9 -10 6 -3t5 2q11 -10 5 -1t7 0"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.4"
            pathLength="1"
          />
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
