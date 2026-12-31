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
