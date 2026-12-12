"use client";

import { Fragment, useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { onHeroStart } from "@/lib/heroSignal";
import { navLinks, site } from "@/lib/data";
import HeroCanvas from "./HeroCanvas";
import HeroAvatar from "./HeroAvatar";
import TerminalCard from "./TerminalCard";
import StatsRow from "./StatsRow";
import Magnetic from "@/components/global/Magnetic";

const LETTERS = ["H", "A", "R", "I"] as const;

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const letters = root.querySelectorAll<HTMLElement>("[data-letter]");
    const avatar = root.querySelector<HTMLElement>("[data-avatar]");
    const chrome = root.querySelectorAll<HTMLElement>("[data-chrome]");
    const type = root.querySelector<HTMLElement>("[data-hero-type]");

    if (reduced) {
      gsap.set([letters, chrome], { yPercent: 0, y: 0, opacity: 1 });
      if (avatar) gsap.set(avatar, { opacity: 1, scale: 1 });
      return;
    }

    gsap.set(letters, { yPercent: 110 });
    if (avatar) gsap.set(avatar, { opacity: 0, scale: 0.96 });
    gsap.set(chrome, { opacity: 0, y: 16 });

    const cleanup = onHeroStart(() => {
      const tl = gsap.timeline();
      tl.to(letters, {
        yPercent: 0,
        duration: 1,
        ease: "power4.out",
        stagger: 0.09,
      });
      if (avatar) {
        tl.to(avatar, { opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" }, "-=0.55");
      }
      tl.to(
        chrome,
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.07 },
        "-=0.5",
      );
    });

    // Scroll parallax: avatar rises faster than the type, type scales down a touch.
    const triggers: ScrollTrigger[] = [];
    if (avatar && type) {
      const tween = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
      // The avatar rides inside the type, so this is extra lift on top of it.
      // Kept proportional and small: his faded lower edge must never climb
      // above the baseline, or the blazer would dissolve across the letters.
      tween.to(avatar, { yPercent: -6, ease: "none" }, 0);
      tween.to(type, { scale: 0.94, y: -40, ease: "none" }, 0);
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    }

    return () => {
      cleanup();
      triggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={rootRef} id="hero" aria-label="Introduction">
      <div id="hero-sentinel" className="relative flex min-h-[100svh] flex-col overflow-hidden">
        <HeroCanvas />
        <div className="blueprint-grid absolute inset-0" aria-hidden="true" />

        {/* Top chrome */}
        <header className="relative z-30 flex items-start justify-between p-5 md:p-8">
          <div data-chrome className="flex items-center gap-3">
            <span className="pulse-dot" aria-hidden="true" />
            <span className="mono-label text-paper/80">{site.status}</span>
          </div>
          <nav data-chrome aria-label="Hero" className="hidden items-center gap-5 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="mono-label text-muted transition-colors hover:text-acid"
              >
                {link.label}
              </a>
            ))}
            <a
              href={site.resumePath}
              download
              className="mono-label rounded-full bg-acid px-3.5 py-2 font-semibold text-ink"
            >
              Résumé ↓
            </a>
          </nav>
        </header>

        {/* Centre composition: field → type → avatar → chrome */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5">
          <div className="relative flex w-full items-end justify-center">
            <h1
              data-hero-type
              className="relative z-10 select-none whitespace-nowrap text-center font-display text-[clamp(110px,26vw,360px)] font-bold leading-[0.85] tracking-[-0.04em] text-paper will-change-transform"
              aria-label={site.name}
            >
              <span aria-hidden="true">
                {LETTERS.map((letter, i) => (
                  <Fragment key={i}>
                    {/* He stands in a gap between HA and RI, overlapping both. */}
                    {i === 2 && (
                      <span className="relative z-10 inline-block h-[0.85em] w-[0.42em] align-bottom">
                        <HeroAvatar />
                      </span>
                    )}
                    <span className="inline-block overflow-hidden align-bottom">
                      <span
                        data-letter
                        className={`inline-block will-change-transform ${
                          i === LETTERS.length - 1 ? "text-acid" : ""
                        }`}
                      >
                        {letter}
                      </span>
                    </span>
                  </Fragment>
                ))}
              </span>
            </h1>
          </div>

          <div data-chrome className="relative z-30 mt-8 flex flex-col items-center gap-2 text-center">
            <p className="mono-label text-paper/90">{site.role}</p>
            <p className="mono-label text-muted">{site.name.toUpperCase()}</p>
          </div>

          <div data-chrome className="relative z-30 mt-8 flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-acid px-6 py-3.5 font-mono text-[13px] font-semibold uppercase tracking-wider text-ink"
              >
                View my work
                <span className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={site.resumePath}
                download
                className="group inline-flex items-center gap-2 rounded-full border border-hairline px-6 py-3.5 font-mono text-[13px] uppercase tracking-wider text-paper transition-colors hover:border-acid hover:text-acid"
              >
                Download résumé
                <span className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Bottom chrome */}
        <div className="relative z-30 flex items-end justify-between gap-6 p-5 md:p-8">
          <div data-chrome className="flex flex-col gap-1">
            <span className="mono-label text-muted">{site.coordinates}</span>
            <span className="mono-label text-muted">{site.established}</span>
          </div>
          <div
            data-chrome
            className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:bottom-8 md:flex"
          >
            <span className="mono-label text-muted">Scroll</span>
            <div className="scroll-line" aria-hidden="true" />
          </div>
          <div data-chrome className="w-full max-w-[340px] md:w-[340px]">
            <TerminalCard />
          </div>
        </div>
      </div>

      <div className="border-y border-hairline">
        <StatsRow />
      </div>
    </section>
  );
}
