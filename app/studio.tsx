import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { travel } from "./scroll";

const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
let context: AudioContext | undefined;
let enabled = false;

// Brief mechanical sounds generated only after explicit opt-in.
export function tick(kind: "paper" | "wood" | "stamp" = "wood") {
  if (!enabled || !context || context.state !== "running") return;
  const ctx = context,
    start = ctx.currentTime;
  const duration = kind === "paper" ? 0.135 : kind === "stamp" ? 0.105 : 0.043;
  const buffer = ctx.createBuffer(
    1,
    Math.ceil(ctx.sampleRate * duration),
    ctx.sampleRate,
  );
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) {
    const u = i / samples.length;
    samples[i] =
      (2 * Math.random() - 1) * Math.pow(1 - u, kind === "paper" ? 1 : 4);
  }
  const src = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter(),
    volume = ctx.createGain();
  src.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(
    kind === "paper" ? 2700 : kind === "wood" ? 1450 : 470,
    start,
  );
  filter.frequency.exponentialRampToValueAtTime(
    kind === "paper" ? 5500 : 180,
    start + duration,
  );
  volume.gain.value = kind === "paper" ? 0.065 : 0.23;
  src.connect(filter).connect(volume).connect(ctx.destination);
  src.start();
}

export function SoundSwitch() {
  const [on, set] = useState(false);
  async function change() {
    if (enabled) {
      enabled = false;
      set(false);
      return;
    }
    if (!window.AudioContext) return;
    context ??= new AudioContext();
    await context.resume();
    enabled = true;
    set(true);
    tick();
  }
  return (
    <button
      className="sound"
      onClick={change}
      aria-pressed={on}
      aria-label="Sound effects"
      title={on ? "Mute sounds" : "Turn on sounds"}
    >
      <svg
        viewBox="0 0 24 24"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 9H7L12 5V19L7 15H3Z" />
        <path
          d={
            on
              ? "M16 9Q19 12 16 15M19 6Q24 12 19 18"
              : "M16 10L21 15M21 10L16 15"
          }
        />
      </svg>
    </button>
  );
}

export function switchTheme(button: HTMLElement) {
  const flip = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.theme = dark ? "dark" : "light";
    } catch {}
  };
  if (calm() || !document.startViewTransition) {
    flip();
    return;
  }
  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2,
    y = box.top + box.height / 2;
  const radius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );
  const change = document.startViewTransition(flip);
  change.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [0, radius].map(
            (r) => "circle(" + r + "px at " + x + "px " + y + "px)",
          ),
        },
        {
          duration: 550,
          easing: "cubic-bezier(.32,.1,.2,1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {});
}

export function Sheet({
  origin,
  title,
  close,
  children,
}: {
  origin: DOMRect;
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const closing = useRef(false);
  function animate(out = false) {
    const el = ref.current!;
    const box = el.getBoundingClientRect();
    const x = origin.x + origin.width / 2 - box.x - box.width / 2,
      y = origin.y + origin.height / 2 - box.y - box.height / 2;
    const scale = Math.min(0.78, Math.max(0.15, origin.width / box.width));
    return el.animate(
      [
        {
          opacity: 0,
          transform:
            "translate(" +
            x +
            "px," +
            y +
            "px) scale(" +
            scale +
            ") rotate(-2deg)",
        },
        { opacity: 1, transform: "none" },
      ],
      {
        duration: calm() ? 0 : out ? 240 : 460,
        easing: out ? "ease-in" : "cubic-bezier(.18,.83,.23,1)",
        direction: out ? "reverse" : "normal",
      },
    );
  }
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    animate();
    tick("paper");
    return () => el.close();
  }, []);
  const dismiss = () => {
    if (closing.current) return;
    closing.current = true;
    animate(true).onfinish = () => {
      ref.current?.close();
      close();
    };
  };
  return createPortal(
    <dialog
      ref={ref}
      data-lenis-prevent=""
      className="sheet"
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        if (e.target === ref.current) dismiss();
      }}
    >
      <div className="sheet-inner">
        <button
          type="button"
          className="dismiss"
          aria-label="Close"
          onClick={dismiss}
        >
          ×
        </button>
        {children}
      </div>
    </dialog>,
    document.body,
  );
}

const sections = [
  "home",
  "work",
  "research",
  "skills",
  "hackathons",
  "about",
  "experience",
  "hobbies",
  "contact",
];
const labels = [
  "Home",
  "Projects",
  "CVE findings",
  "Skills",
  "Hackathons",
  "About",
  "Journey",
  "Hobbies",
  "Contact",
];
export function Progress() {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = track.current!,
      links = Array.from(root.querySelectorAll("a"));
    const nodes = sections.map((s) => document.getElementById(s)!);
    let stops: number[] = [],
      end = 1,
      last = -1,
      frame = 0;
    function update() {
      frame = 0;
      const y = Math.max(scrollY, 0),
        fraction = Math.min(1, y / end);
      root.style.setProperty("--read", String(fraction));
      let index = 0;
      while (
        index < stops.length - 1 &&
        stops[index + 1] <= y + innerHeight * 0.39
      )
        index++;
      if (fraction > 0.997) index = links.length - 1;
      if (index !== last) {
        links[last]?.removeAttribute("aria-current");
        links[index].setAttribute("aria-current", "location");
        last = index;
      }
    }
    function resize() {
      stops = nodes.map((el) => el.offsetTop);
      end = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      update();
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(document.body);
    resize();
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
    };
  }, []);
  return (
    <div
      className="progress"
      role="navigation"
      aria-label="Page progress"
      ref={track}
    >
      {sections.map((id, i) => (
        <a key={id} href={"#" + id} aria-label={labels[i]}>
          <span>{labels[i]}</span>
        </a>
      ))}
    </div>
  );
}

export function magnet(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse" || calm()) return;
  const el = e.currentTarget,
    b = el.getBoundingClientRect();
  el.style.translate =
    (e.clientX - b.left - b.width / 2) * 0.17 +
    "px " +
    (e.clientY - b.top - b.height / 2) * 0.22 +
    "px";
}
export function release(e: React.PointerEvent<HTMLElement>) {
  e.currentTarget.style.translate = "";
}

export function useStudio() {
  useEffect(() => {
    const home = document.getElementById("home")!;
    const head = home.querySelector<HTMLElement>(".head")!;
    const portrait = home.querySelector<HTMLElement>(".portrait")!;
    const intro = home.querySelector<HTMLElement>(".intro>div")!;
    const note = home.querySelector<HTMLElement>(".scroll-note")!;
    const stars = home.querySelector<SVGSVGElement>(".stars")!;
    const plane = home.querySelector<SVGSVGElement>(".breeze")!;
    const letters = Array.from(
      home.querySelectorAll<SVGPathElement>(".bend path"),
    );
    const reduced = matchMedia("(prefers-reduced-motion:reduce)");
    let px = 0,
      py = 0,
      frame = 0,
      moving = 0,
      last = -1;
    function look() {
      moving = 0;
      head.style.rotate = px * 2.4 + "deg";
      head.style.translate = px * 0.63 + "% " + py * 0.42 + "%";
      stars.style.translate = px * 12 + "px " + py * 12 + "px";
      plane.style.translate = -px * 17 + "px " + -py * 9 + "px";
    }
    function point(e: PointerEvent) {
      if (reduced.matches) return;
      px = (2 * e.clientX) / innerWidth - 1;
      py = (2 * e.clientY) / innerHeight - 1;
      if (!moving) moving = requestAnimationFrame(look);
    }
    function reset() {
      px = py = 0;
      look();
    }
    function draw() {
      frame = 0;
      const p = reduced.matches
        ? 0
        : Math.min(1, Math.max(0, scrollY / innerHeight));
      if (last === p) return;
      last = p;
      intro.style.opacity = note.style.opacity = String(Math.max(0, 1 - p * 6));
      portrait.style.translate = "0 " + p * p * 26 + "%";
      letters.forEach((el, i) => {
        const side = i < 2 ? -1 : 1;
        el.style.translate =
          side * p * (i === 0 || i === 3 ? 24 : 9) + "vw " + -p * 8 + "vh";
        el.style.rotate = side * p * 10 + "deg";
      });
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function change() {
      reset();
      queue();
    }
    const visibility = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) =>
          target.classList.toggle("in-view", isIntersecting),
        );
      },
      { rootMargin: "40px" },
    );
    document
      .querySelectorAll(
        "#home,#skills,.rail,.research,#hackathons,#contact,.wheel",
      )
      .forEach((el) => visibility.observe(el));
    home.addEventListener("pointermove", point, { passive: true });
    home.addEventListener("pointerdown", point, { passive: true });
    home.addEventListener("pointerleave", reset);
    let taps = 0;
    const hat = document.querySelector<SVGSVGElement>(".brand .hat")!;
    function surprise() {
      if (++taps % 3 !== 0 || reduced.matches) return;
      hat.animate(
        [
          { rotate: "0deg" },
          { rotate: "-38deg", translate: "0 -15%" },
          { rotate: "360deg", translate: "0 0" },
        ],
        { duration: 760, easing: "cubic-bezier(.28,.03,.15,1)" },
      );
      tick("paper");
    }
    hat.addEventListener("click", surprise);
    reduced.addEventListener("change", change);
    window.addEventListener("scroll", queue, { passive: true });
    draw();
    return () => {
      cancelAnimationFrame(moving);
      cancelAnimationFrame(frame);
      visibility.disconnect();
      reduced.removeEventListener("change", change);
      home.removeEventListener("pointermove", point);
      home.removeEventListener("pointerdown", point);
      home.removeEventListener("pointerleave", reset);
      hat.removeEventListener("click", surprise);
      window.removeEventListener("scroll", queue);
    };
  }, []);
}

export function Portrait() {
  const image = "/assets/hero-sketchy-strawhat.webp";
  return (
    <>
      <div className="portrait">
        <img
          className="jacket"
          fetchPriority="high"
          src={image}
          alt="Sketch of Hariharan in a straw hat"
        />
        <div className="head" aria-hidden="true">
          <img fetchPriority="high" src={image} alt="" />
          <svg viewBox="0 0 1200 1200" fill="none" className="expression">
            <g className="lids" fill="#ffdfc4">
              <path d="M469 438Q514 387 572 430L577 458Q523 478 478 451Z M638 449Q670 403 731 439L732 464Q686 485 639 457Z" />
              <path
                d="M477 438Q519 461 566 442M645 448Q684 474 727 452"
                stroke="#41261b"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
              />
            </g>
            <g
              className="wisp"
              stroke="#482e23"
              strokeWidth="3.5"
              strokeLinecap="round"
            >
              <path d="M505 280Q431 356 381 312M480 303Q393 350 352 326M482 315Q417 361 387 368" />
            </g>
            <g
              className="wisp east"
              stroke="#40291e"
              strokeWidth="4"
              strokeLinecap="round"
            >
              <path d="M758 289Q844 377 902 320M764 317Q841 396 878 380M748 306Q841 379 869 356" />
            </g>
          </svg>
        </div>
      </div>
      <svg
        className="breeze"
        viewBox="0 0 126 66"
        stroke="currentColor"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path strokeDasharray="3 6" d="M1 56C68 21 13 13 22 42S56 69 76 29" />
        <path fill="var(--paper)" d="M50 16L121 4L89 49L80 31L69 39L70 27Z" />
        <path d="M70 27L121 4L80 31L69 39" />
      </svg>
    </>
  );
}
export function launch(e: React.MouseEvent<HTMLAnchorElement>) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || calm()) return;
  e.preventDefault();
  const hat = e.currentTarget.querySelector(".hat")!;
  const flight = hat.animate(
    [
      { translate: "0 0" },
      { translate: "0 15%", rotate: "-14deg", offset: 0.18 },
      { translate: "15vw -90vh", rotate: "230deg" },
    ],
    { duration: 650, easing: "ease-in" },
  );
  tick("paper");
  setTimeout(() => {
    history.replaceState(null, "", "#home");
    travel(0, 1.35);
  }, 280);
  flight.onfinish = () => flight.cancel();
}
