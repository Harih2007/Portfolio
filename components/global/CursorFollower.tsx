"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

export default function CursorFollower() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (touch || reduced) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    if (!ring) return;

    const pos = { x: -100, y: -100 };
    const target = { x: -100, y: -100 };
    let hoveringLink = false;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const badge = el.closest<HTMLElement>("[data-cursor]");
      setLabel(badge ? badge.dataset.cursor ?? null : null);
      hoveringLink = !badge && !!el.closest("a, button");
    };

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.16;
      pos.y += (target.y - pos.y) * 0.16;
      gsap.set(ring, { x: pos.x, y: pos.y });
      ring.dataset.link = String(hoveringLink);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      gsap.ticker.remove(tick);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[150] -translate-x-1/2 -translate-y-1/2"
    >
      <div
        className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-all duration-300 ease-out ${
          label
            ? "h-auto w-auto bg-acid px-4 py-2"
            : "h-8 w-8 border border-paper/40 bg-transparent"
        }`}
      >
        {label ? (
          <span className="mono-label whitespace-nowrap font-semibold text-ink">{label}</span>
        ) : null}
      </div>
    </div>
  );
}
