import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { travel, bookmark, onScrollFrame, requestPaint } from "./scroll";

const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
import { sound as tick } from "./foley";
import { record } from "./events";
export { tick };
export { SoundSwitch } from "./foley";

export function switchTheme(button: HTMLElement) {
  const flip = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.theme = dark ? "dark" : "light";
    } catch {}
  };
  if (
    calm() ||
    document.documentElement.classList.contains("lightweight") ||
    !document.startViewTransition
  ) {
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
          clipPath: [0, 0.14, 0.41, 0.77, 1.16].map((fraction) => {
            const points = Array.from({ length: 48 }, (_, i) => {
              const a = (i * Math.PI) / 24;
              const r =
                radius *
                fraction *
                (1 +
                  0.055 * Math.sin(5 * a + fraction) +
                  0.036 * Math.cos(9 * a - fraction * 2) +
                  0.02 * Math.sin(13 * a));
              return (
                (x + Math.cos(a) * r).toFixed(1) +
                "px " +
                (y + Math.sin(a) * r).toFixed(1) +
                "px"
              );
            });
            return "polygon(" + points.join(",") + ")";
          }),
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
    const enter = animate();
    tick("paper");
    return () => {
      enter.cancel();
      el.close();
    };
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
  "hackathons",
  "experience",
  "skills",
  "hobbies",
  "about",
  "contact",
];
const labels = [
  "Home",
  "Projects",
  "CVE findings",
  "Hackathons",
  "Journey",
  "Skills",
  "Hobbies",
  "About",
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
      last = -1;
    function update(scroll: number, _width: number, height: number) {
      const y = Math.max(scroll, 0),
        fraction = Math.min(1, y / end);
      root.style.setProperty("--read", String(fraction));
      let index = 0;
      while (index < stops.length - 1 && stops[index + 1] <= y + height * 0.39)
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
      requestPaint();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(document.body);
    resize();
    const unsubscribe = onScrollFrame(update);
    return () => {
      observer.disconnect();
      unsubscribe();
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
    const eyes = head.querySelector<SVGImageElement>(".gaze")!;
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
      moving = 0,
      last = -1;
    function look() {
      moving = 0;
      head.style.rotate = px * 2.4 + "deg";
      eyes.style.transform =
        "translate(" +
        (px * 5).toFixed(2) +
        "px," +
        (py * 1.8).toFixed(2) +
        "px)";
      head.style.translate = px * 0.63 + "% " + py * 0.42 + "%";
      stars.style.translate = px * 12 + "px " + py * 12 + "px";
      plane.style.translate = -px * 17 + "px " + -py * 9 + "px";
    }
    // A deliberate tap on the hat tips it. Swiping past the face won't trigger it.
    let nod: Animation | undefined, blink: Animation | undefined;
    function tip(e: MouseEvent) {
      if (
        reduced.matches ||
        !e.detail ||
        (e.target as Element).closest("a,button")
      )
        return;
      const bounds = portrait.getBoundingClientRect();
      const u = (e.clientX - bounds.left) / bounds.width;
      const v = (e.clientY - bounds.top) / bounds.height;
      if (((u - 0.5) / 0.31) ** 2 + ((v - 0.18) / 0.14) ** 2 > 1) return;
      nod?.cancel();
      blink?.cancel();
      nod = head.animate(
        [
          { transform: "none" },
          { transform: "translateY(-.38%) rotate(1.4deg)", offset: 0.17 },
          { transform: "translateY(1.25%) rotate(-3.3deg)", offset: 0.44 },
          { transform: "translateY(-.22%) rotate(.65deg)", offset: 0.79 },
          { transform: "none" },
        ],
        { duration: 655, easing: "ease-in-out" },
      );
      blink = head
        .querySelector(".lids")!
        .animate(
          [
            { opacity: 0 },
            { opacity: 1, offset: 0.4 },
            { opacity: 1, offset: 0.65 },
            { opacity: 0 },
          ],
          { delay: 172, duration: 145 },
        );
      tick("paper");
    }
    function lift(e: PointerEvent) {
      if (e.pointerType !== "mouse") reset();
    }
    function point(e: PointerEvent) {
      if (reduced.matches) return;
      px = (2 * e.clientX) / innerWidth - 1;
      py = (2 * e.clientY) / innerHeight - 1;
      if (!moving) moving = requestAnimationFrame(look);
    }
    function reset() {
      cancelAnimationFrame(moving);
      px = py = 0;
      look();
    }
    function draw(y: number, _width: number, height: number) {
      const p = reduced.matches ? 0 : Math.min(1, Math.max(0, y / height));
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
    function change() {
      nod?.cancel();
      blink?.cancel();
      reset();
      requestPaint();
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
        "#home,#skills,.rail,.research,#hackathons,#contact,#hobbies,.wheel",
      )
      .forEach((el) => visibility.observe(el));
    home.addEventListener("pointermove", point, { passive: true });
    home.addEventListener("pointerdown", point, { passive: true });
    home.addEventListener("pointerleave", reset);
    home.addEventListener("pointerup", lift);
    home.addEventListener("pointercancel", reset);
    home.addEventListener("click", tip);
    let taps = 0;
    const hat = document.querySelector<SVGSVGElement>(".brand .hat")!;
    const brand = hat.closest("a")!;
    function surprise() {
      if (++taps % 3 !== 0) return;
      record("hat");
      if (reduced.matches) return;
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
    brand.addEventListener("click", surprise);
    reduced.addEventListener("change", change);
    const unsubscribe = onScrollFrame(draw);
    return () => {
      cancelAnimationFrame(moving);
      visibility.disconnect();
      reduced.removeEventListener("change", change);
      home.removeEventListener("pointermove", point);
      home.removeEventListener("pointerdown", point);
      home.removeEventListener("pointerleave", reset);
      home.removeEventListener("pointerup", lift);
      home.removeEventListener("pointercancel", reset);
      home.removeEventListener("click", tip);
      nod?.cancel();
      blink?.cancel();
      brand.removeEventListener("click", surprise);
      unsubscribe();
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
            <defs>
              <clipPath id="portrait-eyes">
                <path d="M490 438Q524 416 559 442L558 451Q522 462 491 446Z M650 452Q675 423 717 452L714 460Q681 473 653 458Z" />
              </clipPath>
            </defs>
            <g clipPath="url(#portrait-eyes)">
              <image className="gaze" href={image} width="1200" height="1200" />
            </g>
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
  const actor = document.querySelector<HTMLElement>(".traveller");
  if (actor) actor.dataset.returning = String(scrollY);
  tick("flight");
  bookmark("#home", 0);
  const home = document.getElementById("home")!;
  home.tabIndex = -1;
  home.focus({ preventScroll: true });
  travel(0, 1.44, (t) => t * t * (3 - 2 * t));
  flight.onfinish = () => flight.cancel();
}
