"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Site-wide backdrop: three soft acid fields that drift on their own and
 * slide against each other as the page scrolls. Gradients only (no blur
 * filters), moved with transforms.
 */
export default function Aurora() {
  const shiftRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = shiftRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.fromTo(
      el,
      { yPercent: 6, xPercent: -4, rotation: -4 },
      {
        yPercent: -10,
        xPercent: 5,
        rotation: 7,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "max",
          scrub: 1.2,
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div ref={shiftRef} className="absolute -inset-[20%] will-change-transform">
        <div className="aurora-blob aurora-a" />
        <div className="aurora-blob aurora-b" />
        <div className="aurora-blob aurora-c" />
      </div>
    </div>
  );
}
