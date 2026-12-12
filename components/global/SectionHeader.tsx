"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#";

interface Props {
  number: string;
  eyebrow: string;
  title: string;
  className?: string;
}

export default function SectionHeader({ number, eyebrow, title, className = "" }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const eyebrowEl = eyebrowRef.current;
    if (!root || !eyebrowEl) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const words = root.querySelectorAll<HTMLElement>("[data-word]");

    if (reduced) {
      gsap.set(words, { yPercent: 0, opacity: 1 });
      return;
    }

    gsap.set(words, { yPercent: 110, opacity: 0 });

    let rafId = 0;
    const scramble = () => {
      const original = eyebrowEl.dataset.text ?? "";
      const start = performance.now();
      const duration = 700;
      const step = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const settled = Math.floor(p * original.length);
        let out = original.slice(0, settled);
        for (let i = settled; i < original.length; i++) {
          out += original[i] === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        eyebrowEl.textContent = out;
        if (p < 1) rafId = requestAnimationFrame(step);
      };
      rafId = requestAnimationFrame(step);
    };

    const st = ScrollTrigger.create({
      trigger: root,
      start: "top 80%",
      once: true,
      onEnter: () => {
        scramble();
        gsap.to(words, {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
          delay: 0.15,
        });
      },
    });

    return () => {
      st.kill();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={rootRef} className={`mb-14 md:mb-20 ${className}`}>
      <div className="mb-4 flex items-baseline gap-4">
        <span className="mono-label text-acid">{number}</span>
        <span ref={eyebrowRef} data-text={eyebrow} className="mono-label text-muted">
          {eyebrow}
        </span>
      </div>
      <h2
        className="font-display text-[clamp(44px,8vw,120px)] font-semibold uppercase leading-[0.9] tracking-[-0.03em] text-paper"
        aria-label={title}
      >
        {title.split(" ").map((word, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden="true">
            <span data-word className="inline-block will-change-transform">
              {word}
            </span>
            {i < title.split(" ").length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </h2>
    </div>
  );
}
