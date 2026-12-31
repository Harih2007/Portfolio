import { useEffect } from "react";
import { Hat } from "./art";
import { connectChapters } from "./chapters";

function skip() {
  document.documentElement.classList.remove("opening");
}
export function Voyage() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion:reduce)"),
      html = document.documentElement;
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    html.classList.toggle(
      "lightweight",
      (nav.deviceMemory || 8) <= 3 ||
        nav.hardwareConcurrency <= 4 ||
        nav.connection?.saveData === true,
    );
    // Sample only while the viewport is moving. Avoid switching quality on a
    // single late frame, and keep the lighter mode for this visit.
    let last = 0,
      late = 0,
      samples = 0,
      frame = 0;
    function sample(now: number) {
      frame = 0;
      const dt = now - last;
      last = now;
      if (dt > 105) {
        late = samples = 0;
        return;
      }
      if (dt > 24) late++;
      if (++samples < 36) return;
      if (late >= 13) {
        html.classList.add("lightweight");
        window.removeEventListener("scroll", moving);
      }
      samples = late = 0;
    }
    function moving() {
      if (!frame && !motion.matches) frame = requestAnimationFrame(sample);
    }
    if (!html.classList.contains("lightweight"))
      window.addEventListener("scroll", moving, { passive: true });
    let release: (() => void) | undefined;
    function configure() {
      release?.();
      html.classList.toggle("moving-art", !motion.matches);
      release = motion.matches ? undefined : connectChapters();
    }
    function buzz(e: PointerEvent) {
      if (
        e.pointerType === "touch" &&
        !motion.matches &&
        navigator.vibrate &&
        (e.target as Element).closest(
          ".poster,.planet button,.hobbies button,.board button,.shot,.collection",
        )
      )
        navigator.vibrate(8);
    }
    configure();
    motion.addEventListener("change", configure);
    document.addEventListener("pointerup", buzz, { passive: true });
    return () => {
      release?.();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", moving);
      html.classList.remove("moving-art");
      motion.removeEventListener("change", configure);
      document.removeEventListener("pointerup", buzz);
    };
  }, []);
  return (
    <div className="overture">
      <Hat />
      <button onClick={skip}>Skip intro</button>
    </div>
  );
}
