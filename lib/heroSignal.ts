// Coordinates the preloader → hero entrance handoff without prop drilling.

declare global {
  interface Window {
    __heroStart?: boolean;
    __lenis?: { scrollTo: (target: number | string, opts?: Record<string, unknown>) => void } | null;
  }
}

export function signalHeroStart(): void {
  window.__heroStart = true;
  window.dispatchEvent(new Event("hero:start"));
}

export function onHeroStart(cb: () => void): () => void {
  if (window.__heroStart) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener("hero:start", handler, { once: true });
  return () => window.removeEventListener("hero:start", handler);
}

export function scrollToTarget(target: string | number): void {
  if (window.__lenis) {
    window.__lenis.scrollTo(target, { duration: 1.2 });
  } else if (typeof target === "string") {
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  } else {
    window.scrollTo({ top: target, behavior: "smooth" });
  }
}
