"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/** A faint blueprint grid that scrolls at its own pace behind a section. */
export default function GridParallax() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    const host = grid?.parentElement;
    if (!grid || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.fromTo(
      grid,
      { yPercent: -9 },
      {
        yPercent: 9,
        ease: "none",
        scrollTrigger: {
          trigger: host,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div ref={gridRef} className="parallax-grid absolute inset-x-0 -top-[15%] h-[130%] will-change-transform" />
    </div>
  );
}
