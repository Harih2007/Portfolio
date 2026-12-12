"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "motion/react";
import { gsap } from "@/lib/gsap";
import { about } from "@/lib/data";
import SectionHeader from "@/components/global/SectionHeader";
import Reveal from "@/components/global/Reveal";
import GridParallax from "@/components/ambient/GridParallax";
import HobbyParticles from "@/components/ambient/HobbyParticles";

function BentoCard({ label, value }: { label: string; value: string }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const srx = useSpring(rx, { stiffness: 180, damping: 18 });
  const sry = useSpring(ry, { stiffness: 180, damping: 18 });
  const highlight = useMotionTemplate`radial-gradient(220px circle at ${mx}% ${my}%, rgba(198,241,53,0.09), transparent 70%)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * 16);
    rx.set((0.5 - py) * 16);
    mx.set(px * 100);
    my.set(py * 100);
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 700 }}
      className="relative flex h-full flex-col justify-between gap-6 rounded-lg border border-hairline bg-white/[0.02] p-5 md:p-6"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-lg"
        style={{ background: highlight }}
      />
      <span className="mono-label text-muted">{label}</span>
      <span className="font-display text-lg font-medium leading-tight text-paper md:text-xl">
        {value}
      </span>
    </motion.div>
  );
}

export default function About() {
  const statementRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = statementRef.current;
    if (!el) return;

    const words = el.querySelectorAll<HTMLElement>("[data-word]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(words, { opacity: 1 });
      return;
    }

    const tween = gsap.to(words, {
      opacity: 1,
      ease: "none",
      stagger: 0.25,
      scrollTrigger: {
        trigger: el,
        start: "top 78%",
        end: "bottom 42%",
        scrub: 0.4,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section id="about" aria-label="About" className="relative px-5 py-24 md:px-10 md:py-36">
      <GridParallax />
      <HobbyParticles theme="video" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeader number="03" eyebrow="WHO I AM" title="About" />

        <p
          ref={statementRef}
          className="max-w-5xl font-display text-[clamp(26px,4.2vw,56px)] font-medium leading-[1.12] tracking-[-0.02em] text-paper"
        >
          {about.statement.split(" ").map((word, i) => (
            <span key={i} data-word className="opacity-[0.15]">
              {word}{" "}
            </span>
          ))}
        </p>

        <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <Reveal>
            <p className="max-w-md text-[15px] leading-relaxed text-muted md:text-base">
              {about.bio}
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {about.facts.map((fact, i) => (
              <Reveal key={fact.label} delay={i * 0.06} className="h-full">
                <BentoCard label={fact.label} value={fact.value} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
