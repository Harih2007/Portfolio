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
    // Measure adjacent animation frames during scroll bursts, never the
    // interval between input events. No idle loop or telemetry.
    let last = 0,
      late = 0,
      samples = 0,
      through = 0,
      frame = 0;
    function sample(now: number) {
      frame = 0;
      if (motion.matches || document.hidden || now > through) {
        last = 0;
        return;
      }
      if (last) {
        if (now - last > 24) late++;
        if (++samples >= 32) {
          if (late >= 9) {
            html.classList.add("lightweight");
            window.removeEventListener("scroll", moving);
            return;
          }
          samples = late = 0;
        }
      }
      last = now;
      frame = requestAnimationFrame(sample);
    }
    function moving() {
      if (motion.matches || document.hidden) return;
      const now = performance.now();
      if (now > through) last = 0;
      through = now + 68;
      if (!frame) frame = requestAnimationFrame(sample);
    }
    if (!html.classList.contains("lightweight"))
      window.addEventListener("scroll", moving, { passive: true });
    let release: (() => void) | undefined;
    function configure() {
      release?.();
      last = late = samples = through = 0;
      html.classList.toggle("moving-art", !motion.matches);
      release = motion.matches ? undefined : connectChapters();
    }
    function buzz(e: MouseEvent) {
      if (
        "pointerType" in e &&
        e.pointerType === "touch" &&
        !motion.matches &&
        navigator.vibrate &&
        (e.target as Element).closest(
          ".poster,.planet button,.hobbies button,.board button,.shot,.collection,.experiment button",
        )
      )
        navigator.vibrate(8);
    }
    configure();
    motion.addEventListener("change", configure);
    document.addEventListener("click", buzz, { passive: true });
    return () => {
      release?.();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", moving);
      html.classList.remove("moving-art");
      motion.removeEventListener("change", configure);
      document.removeEventListener("click", buzz);
    };
  }, []);
  return (
    <div className="overture">
      <Hat />
      <button onClick={skip}>Skip intro</button>
    </div>
  );
}
