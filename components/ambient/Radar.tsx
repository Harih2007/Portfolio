"use client";

import { useRef } from "react";
import { useAmbientActive } from "@/lib/hooks";

/** Slow radar: static range rings, pulsing rings and a rotating sweep. */
export default function Radar({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useAmbientActive(ref);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`ambient radar pointer-events-none absolute aspect-square ${className}`}
    >
      <div className="radar-range" />
      <div className="radar-sweep" />
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="radar-ring" style={{ animationDelay: `${i * -2}s` }} />
      ))}
    </div>
  );
}
