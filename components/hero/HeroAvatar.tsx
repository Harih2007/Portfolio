"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { site } from "@/lib/data";

const BLINK_HOLD_MS = 120;
const BLINK_MIN_MS = 3000;
const BLINK_MAX_MS = 5000;

// Sized in em so the avatar scales with the "HARI" type it stands in.
const SIZES = "(min-width: 1385px) 400px, 29vw";

export default function HeroAvatar() {
  const leanRef = useRef<HTMLSpanElement>(null);
  const blinkRef = useRef<HTMLImageElement>(null);

  // Lean toward the cursor.
  useEffect(() => {
    const el = leanRef.current;
    if (!el) return;

    const touch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (touch || reduced) return;

    const current = { x: 0, y: 0, r: 0 };
    const target = { x: 0, y: 0, r: 0 };

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      target.x = nx * 10;
      target.y = ny * 6;
      target.r = nx * 1.5;
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;
      current.r += (target.r - current.r) * 0.06;
      gsap.set(el, { x: current.x, y: current.y, rotation: current.r });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      gsap.ticker.remove(tick);
    };
  }, []);

  // Blink: flash the eyes-closed frame over the eyes-open one.
  useEffect(() => {
    const blink = blinkRef.current;
    if (!blink) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let wait = 0;
    let hold = 0;

    const schedule = () => {
      const delay = BLINK_MIN_MS + Math.random() * (BLINK_MAX_MS - BLINK_MIN_MS);
      wait = window.setTimeout(() => {
        if (document.hidden) {
          schedule();
          return;
        }
        blink.style.opacity = "1";
        hold = window.setTimeout(() => {
          blink.style.opacity = "0";
          schedule();
        }, BLINK_HOLD_MS);
      }, delay);
    };
    schedule();

    return () => {
      clearTimeout(wait);
      clearTimeout(hold);
    };
  }, []);

  return (
    <span
      data-avatar
      className="pointer-events-none absolute bottom-[-0.13em] left-1/2 block aspect-square w-[1.08em] -translate-x-1/2"
    >
      <span ref={leanRef} className="block h-full w-full will-change-transform">
        <span className="avatar-float avatar-fade relative block h-full w-full">
          <Image
            src="/avatar.png"
            alt={`Animated-style portrait of ${site.name}`}
            fill
            priority
            sizes={SIZES}
            className="select-none object-contain"
          />
          <Image
            ref={blinkRef}
            src="/avatar-blink.png"
            alt=""
            fill
            priority
            sizes={SIZES}
            className="select-none object-contain opacity-0 transition-opacity duration-[60ms] ease-linear"
          />
        </span>
      </span>
    </span>
  );
}
