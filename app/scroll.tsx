import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import Lenis from "lenis";

// Coalesce scroll and resize notifications. All chapters read the same
// viewport before any artwork writes styles in this frame.
type Painter = (y: number, width: number, height: number) => void;
const painters = new Set<Painter>();
let paintFrame = 0;
function paintPage() {
  paintFrame = 0;
  const y = scrollY,
    width = innerWidth,
    height = innerHeight;
  for (const paint of painters) paint(y, width, height);
}
export function requestPaint() {
  if (!paintFrame) paintFrame = requestAnimationFrame(paintPage);
}
export function onScrollFrame(paint: Painter) {
  if (!painters.size)
    window.addEventListener("scroll", requestPaint, { passive: true });
  painters.add(paint);
  requestPaint();
  return () => {
    painters.delete(paint);
    if (painters.size) return;
    window.removeEventListener("scroll", requestPaint);
    cancelAnimationFrame(paintFrame);
    paintFrame = 0;
  };
}

export const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ease = (t: number) => 1 - (1 - t) ** 4;
const stepEase = (t: number) => t * t * (3 - 2 * t);
let engine: Lenis | undefined;
export function travel(y: number, duration = 0.5, easing = ease) {
  if (engine) engine.scrollTo(y, { duration, easing });
  else
    window.scrollTo({
      top: y,
      behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
        ? "instant"
        : "smooth",
    });
}
// Let the train take a little longer than the lighter paper transitions.
function stepTo(y: number, duration = 0.45) {
  travel(y, duration, stepEase);
}
function remember() {
  if (history.state?.hariY !== scrollY)
    history.replaceState({ ...history.state, hariY: scrollY }, "");
}
export function bookmark(hash: string, y: number) {
  remember();
  if (location.hash !== hash)
    history.pushState({ ...history.state, hariY: y }, "", hash);
}
function metrics(section: HTMLElement) {
  const steps = Number(section.dataset.steps);
  const start = section.getBoundingClientRect().top + scrollY;
  const distance =
    section.offsetHeight - section.firstElementChild!.clientHeight;
  const duration =
    section.id === "experience"
      ? 0.57
      : section.id === "research"
        ? 0.49
        : 0.435;
  return {
    start,
    end: start + distance,
    step: distance / steps,
    steps,
    duration,
  };
}
export function useNavigation() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const header = document.querySelector("header")!;
    const areas = Array.from(
      document.querySelectorAll<HTMLElement>("[data-steps]"),
    );
    // Read layout only when dimensions change, outside the wheel and touch handlers.
    let stops = areas.map(metrics);
    let reverseStops = [...stops].reverse();
    // One set of measurements and one frame for all three pinned chapters.
    const selected = areas.map(() => -1);
    function paintStops(y: number) {
      for (let i = 0; i < stops.length; i++) {
        const { start, step, steps } = stops[i];
        const next = Math.round(
          clamp((y - start) / Math.max(1, step * steps)) * steps,
        );
        if (selected[i] === next) continue;
        selected[i] = next;
        areas[i].dispatchEvent(new CustomEvent("hari:step", { detail: next }));
      }
    }
    const unsubscribe = onScrollFrame(paintStops);
    const sizes = new ResizeObserver(() => {
      stops = areas.map(metrics);
      reverseStops = [...stops].reverse();
      requestPaint();
    });
    sizes.observe(document.body);
    areas.forEach((area) => sizes.observe(area));
    let lastScroll = scrollY,
      lastTime = 0,
      lockedUntil = 0,
      lastMagnitude = 0,
      lastDirection = 0,
      delta = 0;
    function update() {
      const y = Math.max(0, scrollY);
      if (guard !== undefined && (y - guard) * swipeDir >= 0) {
        const to = guard;
        guard = undefined;
        if (Math.abs(y - to) > 1)
          window.scrollTo({ top: to, behavior: "instant" });
      }
      if (Math.abs(y - lastScroll) > 5 || y < 50) {
        header.classList.toggle("away", y > 75 && y > lastScroll);
        header.classList.toggle("raised", y > 20);
        lastScroll = y;
      }
    }
    // Stop at each end of a scene before stepping through the items.
    function destination(direction: number, amount: number, y = scrollY) {
      for (const { start, end, step, steps } of direction < 0
        ? reverseStops
        : stops) {
        if (y < start - 2) {
          if (direction === 1 && y + amount >= start - 2) return start;
          continue;
        }
        if (y > end + 2) {
          if (direction === -1 && y - amount <= end + 2) return end;
          continue;
        }
        // Reversing a partially completed step should return to its origin.
        const i =
          direction > 0
            ? Math.floor((y - start + 2) / step)
            : Math.ceil((y - start - 2) / step);
        if (i + direction >= 0 && i + direction <= steps)
          return start + step * (i + direction);
      }
    }
    function pace(y: number) {
      return (
        stops.find((stop) => y >= stop.start - 2 && y <= stop.end + 2)
          ?.duration ?? 0.45
      );
    }
    function key(e: KeyboardEvent) {
      if (
        !!document.querySelector(".underside.pinned") ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.shiftKey ||
        document.querySelector("dialog[open]") ||
        (e.target as HTMLElement)?.closest?.("input,textarea,select")
      )
        return;
      const space =
        e.key === " " && !(e.target as HTMLElement)?.closest?.("button,a");
      const direction =
        space || ["ArrowDown", "PageDown", "ArrowRight"].includes(e.key)
          ? 1
          : ["ArrowUp", "PageUp", "ArrowLeft"].includes(e.key)
            ? -1
            : 0;
      if (!direction || e.defaultPrevented) return;
      const next = destination(
        direction,
        space || e.key.startsWith("Page") ? innerHeight : 0,
      );
      if (next !== undefined) {
        e.preventDefault();
        if (!e.repeat) stepTo(next, pace(next));
      }
    }
    // Once a phone swipe begins on a stop, consume only that swipe. Outside
    // the scene the browser keeps normal scrolling and pinch zoom.
    let startX = 0,
      startY = 0,
      sideways = false,
      axis: "x" | "y" | null = null,
      touchOrigin = 0,
      pendingStop: number | undefined,
      swiping = false,
      stepped = false,
      guard: number | undefined,
      swipeDir = 0;
    let usingTool = false;
    function begin(e: TouchEvent) {
      pendingStop = undefined;
      stepped = false;
      usingTool =
        !!(e.target as Element).closest("[data-tool],dialog,.mixer") ||
        !!document.querySelector(".underside.pinned");
      if (
        usingTool ||
        e.touches.length !== 1 ||
        document.querySelector("dialog[open]")
      ) {
        guard = undefined;
        swiping = false;
        return;
      }
      startY = e.touches[0].clientY;
      startX = e.touches[0].clientX;
      axis = null;
      sideways =
        startX > 26 &&
        startX < innerWidth - 26 &&
        !!(e.target as Element).closest("#work,#research");
      touchOrigin = scrollY;
      guard = undefined;
      swipeDir = 0;
      swiping =
        e.touches.length === 1 &&
        !header.contains(e.target as Node) &&
        stops.some(({ start, end }) => {
          return scrollY >= start - 2 && scrollY <= end + 2;
        });
    }
    function move(e: TouchEvent) {
      if (
        usingTool ||
        e.touches.length !== 1 ||
        header.contains(e.target as Node) ||
        document.querySelector("dialog[open]")
      )
        return;
      const dy = startY - e.touches[0].clientY,
        dx = startX - e.touches[0].clientX;
      if (stepped) {
        if (e.cancelable) e.preventDefault();
        return;
      }
      // Resolve a gesture once. A diagonal movement never advances both axes.
      if (swiping && sideways && !axis) {
        if (Math.max(Math.abs(dy), Math.abs(dx)) < 4) return;
        axis = Math.abs(dx) > Math.abs(dy) * 1.55 ? "x" : "y";
      }
      if (swiping && axis === "x") {
        if (e.cancelable) e.preventDefault();
        if (Math.abs(dx) < 36) return;
        stepped = true;
        pendingStop = destination(Math.sign(dx), 0, touchOrigin);
        return;
      }
      if (!dy) return;
      if (!swiping) {
        if (!swipeDir) {
          swipeDir = Math.sign(dy);
          guard = destination(swipeDir, Infinity);
        }
        return;
      }
      // At a chapter's outer edge return control to native scrolling instead of
      // treating the first stop in the next chapter as a neighbouring item.
      const target = destination(Math.sign(dy), 0, touchOrigin);
      if (target === undefined) {
        swiping = false;
        swipeDir = Math.sign(dy);
        guard = destination(swipeDir, Infinity);
        return;
      }
      if (e.cancelable) e.preventDefault();
      if (Math.abs(dy) < 16) return;
      stepped = true;
      // Native momentum may already own this swipe. Clamp it to the
      // original stop's neighbour even if later moves can't be cancelled.
      swipeDir = Math.sign(dy);
      pendingStop = target;
      if (!e.cancelable) {
        guard = target;
        update();
      }
    }
    // A swipe commits on release. Starting smooth scroll under a moving
    // finger lets browser momentum advance a second stop on some phones.
    function finishSwipe(e: TouchEvent) {
      if (e.touches.length || pendingStop === undefined) return;
      const target = pendingStop;
      pendingStop = undefined;
      swiping = false;
      guard = undefined;
      stepTo(target, pace(target));
    }
    function cancelSwipe() {
      pendingStop = guard = undefined;
      swiping = stepped = false;
    }
    function nativeWheel(event: WheelEvent) {
      if (
        engine ||
        event.ctrlKey ||
        !event.deltaY ||
        document.querySelector("dialog[open]")
      )
        return;
      const direction = Math.sign(event.deltaY);
      const unit =
        event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
      const next = destination(direction, Math.abs(event.deltaY) * unit);
      if (next === undefined) return;
      event.preventDefault();
      if (performance.now() < lockedUntil && lastDirection === direction)
        return;
      lastDirection = direction;
      const duration = pace(next);
      lockedUntil =
        performance.now() + (reduced.matches ? 200 : duration * 1000);
      stepTo(next, duration);
    }
    function init() {
      engine?.destroy();
      engine = undefined;
      if (reduced.matches || matchMedia("(pointer:coarse)").matches) return;
      engine = new Lenis({
        autoRaf: true,
        lerp: 0.135,
        virtualScroll: ({ event, deltaY }) => {
          if (event.type !== "wheel" || !deltaY || event.ctrlKey) return true;
          if (document.querySelector("dialog[open],.underside.pinned"))
            return false;
          const now = performance.now(),
            direction = Math.sign(deltaY),
            elapsed = now - lastTime;
          if (direction !== lastDirection || elapsed > 150) delta = 0;
          lastTime = now;
          // Consume the decaying tail of a trackpad swipe after a stop.
          // A fresh impulse, a reverse gesture or a wheel notch can move on.
          const magnitude = Math.abs(deltaY);
          const momentum =
            lockedUntil > 0 &&
            elapsed < 55 &&
            now - lockedUntil < 380 &&
            (magnitude < 12 ||
              (magnitude < 46 && magnitude <= lastMagnitude + 1));
          lastMagnitude = magnitude;
          if ((now < lockedUntil || momentum) && direction === lastDirection) {
            event.preventDefault();
            return false;
          }
          lastDirection = direction;
          const amount =
            Math.abs(deltaY) +
            Math.abs((engine?.targetScroll ?? scrollY) - scrollY);
          const next = destination(direction, amount);
          if (next === undefined) return true;
          event.preventDefault();
          delta += Math.abs(deltaY);
          if (delta >= 18) {
            const duration = pace(next);
            lockedUntil = now + duration * 1000 + 18;
            delta = 0;
            stepTo(next, duration);
          }
          return false;
        },
      });
    }
    function navigate(event: MouseEvent) {
      guard = undefined;
      if (
        event.button ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link = (event.target as Element).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!link || event.defaultPrevented) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      const destinationY = target.getBoundingClientRect().top + scrollY;
      bookmark(link.hash, destinationY);
      if (event.detail === 0 || link.classList.contains("skip-main")) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
      const distance =
        Math.abs(destinationY - scrollY) / Math.max(1, innerHeight);
      travel(destinationY, Math.min(1.18, 0.5 + 0.16 * Math.sqrt(distance)));
    }
    function clearGuard() {
      guard = undefined;
    }
    init();
    const restore = history.scrollRestoration;
    history.scrollRestoration = "manual";
    let historyFrame = 0;
    function revisit(e: PopStateEvent) {
      clearGuard();
      const dialog = document.querySelector<HTMLDialogElement>("dialog[open]");
      if (
        !location.hash.includes("/") &&
        !dialog?.querySelector(".file-link,.file-url")
      )
        dialog?.querySelector<HTMLButtonElement>(".dismiss")?.click();
      const target = document.getElementById(location.hash.slice(1));
      const y = location.hash.includes("/")
        ? scrollY
        : typeof e.state?.hariY === "number"
          ? e.state.hariY
          : target
            ? target.getBoundingClientRect().top + scrollY
            : 0;
      cancelAnimationFrame(historyFrame);
      historyFrame = requestAnimationFrame(() => travel(y, 0.74));
    }
    const visit = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (
      visit?.type !== "navigate" &&
      typeof history.state?.hariY === "number"
    ) {
      if (engine) engine.scrollTo(history.state.hariY, { immediate: true });
      else window.scrollTo({ top: history.state.hariY, behavior: "instant" });
    }
    window.addEventListener("popstate", revisit);
    window.addEventListener("pagehide", remember);
    window.addEventListener("scrollend", remember);
    window.addEventListener("scrollend", clearGuard);
    window.addEventListener("wheel", nativeWheel, { passive: false });
    window.addEventListener("touchstart", begin, { passive: true });
    window.addEventListener("touchmove", move, { passive: false });
    window.addEventListener("touchend", finishSwipe, { passive: true });
    window.addEventListener("touchcancel", cancelSwipe, { passive: true });
    update();
    reduced.addEventListener("change", init);
    document.addEventListener("click", navigate);
    window.addEventListener("keydown", key);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      history.scrollRestoration = restore;
      window.removeEventListener("popstate", revisit);
      window.removeEventListener("pagehide", remember);
      window.removeEventListener("scrollend", remember);
      cancelAnimationFrame(historyFrame);
      unsubscribe();
      sizes.disconnect();
      window.removeEventListener("wheel", nativeWheel);
      window.removeEventListener("scrollend", clearGuard);
      window.removeEventListener("touchstart", begin);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", finishSwipe);
      window.removeEventListener("touchcancel", cancelSwipe);
      engine?.destroy();
      engine = undefined;
      reduced.removeEventListener("change", init);
      document.removeEventListener("click", navigate);
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", update);
    };
  }, []);
}

type StageProps = {
  id: string;
  count: number;
  title: string;
  children: (active: number) => ReactNode;
};
export function Stage({ id, count, title, children }: StageProps) {
  const root = useRef<HTMLElement>(null);
  const transfer = useRef(false);
  const next =
    id === "work"
      ? ["research", "CVE findings"]
      : id === "research"
        ? ["hackathons", "Hackathons"]
        : ["skills", "Skills"];
  const [active, setActive] = useState(0);
  useEffect(() => {
    const el = root.current!;
    function step(event: Event) {
      const focused = document.activeElement;
      transfer.current =
        !!focused &&
        el.contains(focused) &&
        focused.matches(".shot:focus-visible,.poster:focus-visible");
      setActive((event as CustomEvent<number>).detail);
    }
    el.addEventListener("hari:step", step);
    return () => el.removeEventListener("hari:step", step);
  }, []);
  useEffect(() => {
    if (!transfer.current) return;
    transfer.current = false;
    root.current
      ?.querySelector<HTMLElement>('.active .shot, .poster[data-depth="0"]')
      ?.focus({ preventScroll: true });
  }, [active]);
  return (
    <section
      id={id}
      className="scene"
      ref={root}
      aria-labelledby={id + "-chapter"}
      aria-describedby={id + "-instructions"}
      data-steps={count - 1}
      style={{ "--steps": count - 1 } as CSSProperties}
    >
      <div className="stick">
        <h2 id={id + "-chapter"}>{title}</h2>
        <span className="chapter-help" id={id + "-instructions"}>
          Use the up and down arrow keys to move one stop at a time.
        </span>
        <a className="chapter-skip" href={"#" + next[0]}>
          Skip to {next[1]}
        </a>
        {children(active)}
        <div
          className="pager"
          aria-label={title + " · " + (active + 1) + " of " + count}
          role="group"
        >
          {id !== "experience" && (
            <span className="swipe-note" aria-hidden="true">
              Swipe
            </span>
          )}
          <span>
            0{active + 1} <i>/</i> 0{count}
            <span
              className="counter-mark"
              aria-hidden="true"
              style={{ "--step": active, "--total": count } as CSSProperties}
            />
          </span>
        </div>
      </div>
    </section>
  );
}
