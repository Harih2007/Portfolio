"use client";

import { useEffect, useRef, useState } from "react";
import { contact, site } from "@/lib/data";
import SocialPills from "@/components/global/SocialPills";
import { scrollToTarget } from "@/lib/heroSignal";
import SectionHeader from "@/components/global/SectionHeader";
import Reveal from "@/components/global/Reveal";
import Magnetic from "@/components/global/Magnetic";
import Radar from "@/components/ambient/Radar";
import HobbyParticles from "@/components/ambient/HobbyParticles";

function ChennaiClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata",
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="mono-label text-muted tabular-nums" suppressHydrationWarning>
      CHENNAI {time} IST
    </span>
  );
}

function SudoLine() {
  const [output, setOutput] = useState("");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const saved = timers.current;
    return () => saved.forEach(clearTimeout);
  }, []);

  const run = () => {
    if (output) return;
    const response = "ACCESS GRANTED. OPENING SECURE CHANNEL…";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setOutput(response);
      timers.current.push(
        window.setTimeout(() => {
          window.location.href = `mailto:${site.email}`;
        }, 600),
      );
      return;
    }
    let i = 0;
    const type = () => {
      i++;
      setOutput(response.slice(0, i));
      if (i < response.length) {
        timers.current.push(window.setTimeout(type, 28));
      } else {
        timers.current.push(
          window.setTimeout(() => {
            window.location.href = `mailto:${site.email}`;
          }, 700),
        );
      }
    };
    type();
  };

  return (
    <div className="font-mono text-[12px] leading-relaxed md:text-[13px]">
      <button
        type="button"
        onClick={run}
        className="group text-muted transition-colors hover:text-paper focus-visible:text-paper"
        aria-label="Easter egg: run sudo hire hariharan"
      >
        <span className="text-acid">$</span> sudo hire hariharan
        <span className="ml-1 opacity-0 transition-opacity group-hover:opacity-100">⏎</span>
      </button>
      {output && (
        <p className="mt-1 text-acid" role="status">
          &gt; {output}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  return (
    <footer
      id="contact"
      aria-label="Contact"
      className="relative overflow-hidden px-5 pb-10 pt-24 md:px-10 md:pt-36"
    >
      <Radar className="left-1/2 top-[4%] w-[min(1100px,150vw)] -translate-x-[30%] opacity-60" />
      <HobbyParticles theme="blend" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeader number="09" eyebrow="GET IN TOUCH" title="Contact" className="mb-10 md:mb-14" />

        <h2 className="sr-only">{contact.headline.join(" ")}</h2>
        <div aria-hidden="true" className="font-display font-bold uppercase leading-[0.88] tracking-[-0.03em]">
          {contact.headline.map((line, i) => (
            <Reveal key={line} delay={i * 0.08}>
              <span
                className={`block text-[clamp(52px,11vw,160px)] ${
                  i === contact.headline.length - 1 ? "text-outline-acid" : "text-paper"
                }`}
              >
                {line}
              </span>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 md:mt-16" delay={0.1}>
          <Magnetic>
            <a
              href={contact.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${contact.ctaLabel} — opens Gmail in a new tab`}
              className="group inline-flex items-center gap-3 rounded-full bg-acid px-7 py-4 font-mono text-[13px] font-semibold uppercase tracking-wider text-ink md:px-9 md:py-5 md:text-[15px]"
            >
              {contact.ctaLabel}
              <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>
            </a>
          </Magnetic>
        </Reveal>

        <Reveal className="mt-12" delay={0.15}>
          <SocialPills />
        </Reveal>

        <div className="mt-20 flex flex-col gap-6 border-t border-hairline pt-8 md:mt-28">
          <SudoLine />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="mono-label text-muted">{contact.copyright}</span>
            <ChennaiClock />
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToTarget(0)}
                className="mono-label rounded-full border border-hairline px-4 py-2.5 text-paper transition-colors hover:border-acid hover:text-acid"
              >
                Back to top ↑
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </footer>
  );
}
