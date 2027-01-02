"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { marqueeItems } from "@/lib/data";

export default function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 28,
      ease: "none",
      repeat: -1,
    });

    let current = 1;
    let target = 1;
    let paused = false;

    const st = ScrollTrigger.create({
      trigger: track,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const v = self.getVelocity();
        target = gsap.utils.clamp(-3, 3, 1 + v / 900);
        if (Math.abs(target) < 0.4) target = target < 0 ? -0.4 : 0.4;
      },
    });

    const tick = () => {
      current += ((paused ? 0 : target) - current) * 0.06;
      tween.timeScale(current);
      // Ease target back to base speed.
      target += (1 - target) * 0.02;
    };
    gsap.ticker.add(tick);

    const onEnter = () => (paused = true);
    const onLeave = () => (paused = false);
    track.addEventListener("mouseenter", onEnter);
    track.addEventListener("mouseleave", onLeave);

    return () => {
      gsap.ticker.remove(tick);
      st.kill();
      tween.kill();
      track.removeEventListener("mouseenter", onEnter);
      track.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const band = marqueeItems.map((item, i) => (
    <span key={i} className="flex shrink-0 items-center gap-6 pr-6 md:gap-10 md:pr-10">
      <span className="text-outline font-display text-[clamp(56px,10vw,150px)] font-bold uppercase leading-none tracking-[-0.02em]">
        {item}
      </span>
      <span className="text-[clamp(20px,3vw,40px)] text-acid" aria-hidden="true">
        •
      </span>
    </span>
  ));

  return (
    <section aria-label="Focus areas" className="overflow-hidden border-y border-hairline py-6 md:py-10">
      <div ref={trackRef} className="flex w-max will-change-transform">
        <div className="flex">{band}</div>
        <div className="flex" aria-hidden="true">
          {band}
        </div>
      </div>
    </section>
  );
}
