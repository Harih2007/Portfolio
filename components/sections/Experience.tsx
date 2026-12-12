"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { experience } from "@/lib/data";
import SectionHeader from "@/components/global/SectionHeader";
import Reveal from "@/components/global/Reveal";
import HobbyParticles from "@/components/ambient/HobbyParticles";

export default function Experience() {
  const lineRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const line = lineRef.current;
    const list = listRef.current;
    const spot = spotRef.current;
    if (!line || !list) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(line, { scaleY: 1 });
      return;
    }

    // The line draws with scroll; a soft spotlight rides its leading end.
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: list,
        start: "top 75%",
        end: "bottom 55%",
        scrub: 0.4,
        invalidateOnRefresh: true,
      },
    });
    timeline.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: "none" }, 0);
    if (spot) {
      timeline.fromTo(spot, { y: 0 }, { y: () => list.offsetHeight, ease: "none" }, 0);
      timeline.fromTo(spot, { opacity: 0 }, { opacity: 1, ease: "none", duration: 0.08 }, 0);
    }

    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  }, []);

  return (
    <section
      id="experience"
      aria-label="Experience"
      className="relative overflow-x-clip px-5 py-24 md:px-10 md:py-36"
    >
      <HobbyParticles theme="chess" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeader number="04" eyebrow="WHERE I'VE SHIPPED" title="Experience" />

        <div className="relative">
          <div
            ref={spotRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-[720px] w-[720px] opacity-0 will-change-transform"
          >
            <div className="h-full w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(198,241,53,0.09),transparent)]" />
          </div>
          <div className="absolute left-0 top-0 h-full w-px bg-hairline" aria-hidden="true" />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-0 top-0 h-full w-px origin-top bg-acid shadow-[0_0_10px_1px_rgba(198,241,53,0.75),0_0_28px_2px_rgba(198,241,53,0.3)]"
            style={{ transform: "scaleY(0)" }}
          />

          <ol ref={listRef} className="flex flex-col">
            {experience.map((entry, i) => (
              <li key={entry.role + entry.company} className="relative border-b border-hairline py-10 pl-8 last:border-b-0 md:py-14 md:pl-16">
                <span
                  aria-hidden="true"
                  className="absolute left-[-3.5px] top-12 h-2 w-2 rounded-full bg-acid md:top-16"
                />
                <Reveal delay={i * 0.08}>
                  <div className="grid gap-4 md:grid-cols-[1fr_auto] md:gap-10">
                    <div>
                      <h3 className="font-display text-[clamp(26px,3.6vw,48px)] font-semibold leading-tight tracking-[-0.02em] text-paper">
                        {entry.role}
                      </h3>
                      <p className="mono-label mt-2 text-acid">{entry.company.toUpperCase()}</p>
                      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
                        {entry.description}
                      </p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {entry.skills.map((skill) => (
                          <li
                            key={skill}
                            className="mono-label rounded-full border border-hairline px-3 py-1.5 text-paper/70"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <span className="mono-label text-muted md:pt-3 md:text-right">{entry.dates}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
