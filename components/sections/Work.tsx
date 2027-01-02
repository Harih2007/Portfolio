"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { projects, type Project } from "@/lib/data";
import SectionHeader from "@/components/global/SectionHeader";
import ProjectScene from "@/components/scenes/ProjectScene";
import HobbyParticles from "@/components/ambient/HobbyParticles";

function ProjectVisual({ project }: { project: Project }) {
  return (
    <a
      href={project.repo}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="VIEW ↗"
      aria-label={`${project.title} on GitHub`}
      className="group relative block aspect-[10/9] overflow-hidden rounded-2xl border border-hairline md:aspect-auto md:h-full md:min-h-[420px]"
    >
      <div className="absolute inset-0 transition-transform duration-700 ease-out will-change-transform group-hover:scale-105">
        <ProjectScene scene={project.scene} label={project.sceneAlt} />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(18,18,20,0.6),transparent_30%,transparent_78%,rgba(18,18,20,0.55))]"
      />
      <span className="mono-label absolute left-5 top-5 text-paper/50" aria-hidden="true">
        {project.title.toUpperCase()} — {project.index}/05
      </span>
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <li data-card-wrap className="md:sticky md:top-[10vh]">
      <article
        data-card
        className="relative overflow-hidden rounded-[28px] border border-hairline bg-[#121214] shadow-[0_-24px_60px_-30px_rgba(0,0,0,0.9)] will-change-transform"
      >
        <div className="grid gap-6 p-6 md:grid-cols-2 md:gap-10 md:p-12">
          <div className="flex flex-col">
            <span className="mono-label text-muted">
              {project.index} / 05
            </span>
            <h3 className="mt-6 font-display text-[clamp(38px,5.5vw,84px)] font-bold leading-[0.95] tracking-[-0.03em] text-paper">
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-acid"
              >
                {project.title}
              </a>
            </h3>
            <p className="mt-3 font-display text-lg font-medium text-paper/85 md:text-xl">
              {project.pitch}
            </p>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
              {project.description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="mono-label rounded-full border border-hairline px-3 py-1.5 text-paper/70"
                >
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-center gap-6 pt-8">
              <span className="mono-label text-acid">• {project.stat.toUpperCase()}</span>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN ↗"
                  className="mono-label text-paper underline decoration-hairline underline-offset-4 transition-colors hover:text-acid"
                >
                  Live ↗
                </a>
              )}
            </div>
          </div>
          <ProjectVisual project={project} />
        </div>
        <div data-dim aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
      </article>
    </li>
  );
}

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list) return;

    const wraps = Array.from(list.querySelectorAll<HTMLElement>("[data-card-wrap]"));
    const mm = gsap.matchMedia();

    // Stacking: the card being covered scales back and dims.
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      wraps.forEach((wrap, i) => {
        if (i === wraps.length - 1) return;
        const card = wrap.querySelector("[data-card]");
        const dim = wrap.querySelector("[data-dim]");
        gsap
          .timeline({
            scrollTrigger: {
              trigger: wraps[i + 1],
              start: "top bottom",
              end: "top 10%",
              scrub: 0.3,
            },
          })
          .to(card, { scale: 0.94, ease: "none" }, 0)
          .to(dim, { opacity: 0.55, ease: "none" }, 0);
      });
    });

    // Ambient glow: the room takes on the tint of whichever card is active.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const glows = Array.from(section.querySelectorAll<HTMLElement>("[data-glow]"));
      const triggers = wraps.map((wrap, i) =>
        ScrollTrigger.create({
          trigger: wrap,
          start: "top 62%",
          endTrigger: wraps[i + 1] ?? section,
          end: wraps[i + 1] ? "top 62%" : "bottom 55%",
          onToggle: (self) => {
            gsap.to(glows[i], {
              opacity: self.isActive ? 1 : 0,
              duration: 0.9,
              ease: "power2.out",
              overwrite: true,
            });
          },
        }),
      );
      return () => triggers.forEach((t) => t.kill());
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-label="Selected work"
      className="relative px-5 py-24 md:px-10 md:py-36"
    >
      <HobbyParticles theme="webdev" />

      {/* Ambient glow, pinned to the viewport for the length of the section */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="sticky top-0 h-screen overflow-hidden">
          {projects.map((project) => (
            <div
              key={project.title}
              data-glow
              className="absolute inset-0 opacity-0 will-change-[opacity]"
              style={{
                background: `radial-gradient(55% 60% at 78% 42%, rgba(${project.glow},0.13), transparent 70%), radial-gradient(40% 45% at 12% 80%, rgba(${project.glow},0.07), transparent 70%)`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl">
        <SectionHeader number="05" eyebrow="SELECTED WORK" title="Things I've shipped" />
        <ul ref={listRef} className="flex flex-col gap-6 md:gap-[12vh] md:pb-[10vh]">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </ul>
      </div>
    </section>
  );
}
