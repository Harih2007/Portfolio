import { useEffect, type RefObject } from "react";
export function record(mark: string) {
  window.dispatchEvent(new CustomEvent("hari:discover", { detail: mark }));
}
export function useRead(
  ref: RefObject<HTMLElement | null>,
  mark: string | null,
) {
  useEffect(() => {
    const node = ref.current;
    if (!node || !mark) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (entry.intersectionRatio >= 0.58)
          timer = window.setTimeout(() => {
            if (!document.hidden) record(mark);
          }, 780);
      },
      { threshold: [0.58] },
    );
    observer.observe(node);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [ref, mark]);
}
