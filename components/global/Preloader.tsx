"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { signalHeroStart } from "@/lib/heroSignal";
import { site } from "@/lib/data";

const SESSION_KEY = "hari-preloader-seen";

export default function Preloader() {
  const [gone, setGone] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem(SESSION_KEY) === "1";

    if (seen || reduced) {
      setGone(true);
      signalHeroStart();
      return;
    }

    sessionStorage.setItem(SESSION_KEY, "1");
    const counter = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setGone(true);
        signalHeroStart();
      },
    });

    tl.to(counter, {
      v: 100,
      duration: 1.1,
      ease: "power2.inOut",
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
        }
      },
    })
      .fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.1, ease: "power2.inOut" },
        0,
      )
      .to(panelRef.current, {
        yPercent: -100,
        duration: 0.55,
        ease: "power3.inOut",
        delay: 0.1,
      });

    return () => {
      tl.kill();
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={panelRef}
      aria-hidden="true"
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-ink p-6 md:p-10"
    >
      <div className="flex items-start justify-between">
        <span className="mono-label text-paper">{site.name.toUpperCase()}</span>
        <span ref={counterRef} className="mono-label text-acid tabular-nums">
          000
        </span>
      </div>
      <div
        ref={lineRef}
        className="h-px w-full origin-left bg-acid"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
