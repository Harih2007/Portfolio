"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { stats } from "@/lib/data";

function format(el: HTMLElement, v: number) {
  const decimals = Number(el.dataset.decimals ?? 0);
  el.textContent = v.toFixed(decimals) + (el.dataset.suffix ?? "");
}

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const obj = { v: 0 };
  gsap.to(obj, {
    v: target,
    duration: 1.4,
    ease: "power2.out",
    overwrite: true,
    onUpdate: () => format(el, obj.v),
  });
}

export default function StatsRow() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const nums = root.querySelectorAll<HTMLElement>("[data-count]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      nums.forEach((el) => format(el, Number(el.dataset.count)));
      return;
    }

    const st = ScrollTrigger.create({
      trigger: root,
      start: "top 92%",
      once: true,
      onEnter: () => nums.forEach(countUp),
    });

    return () => st.kill();
  }, []);

  // Hovering a cell replays its count-up.
  const replay = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget.querySelector<HTMLElement>("[data-count]");
    if (el) countUp(el);
  };

  return (
    <div ref={rootRef} className="grid grid-cols-2 gap-px bg-hairline sm:grid-cols-3 md:grid-cols-5">
      {stats.map((stat) => (
        <a
          key={stat.label}
          href={stat.href}
          {...(stat.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          onMouseEnter={replay}
          aria-label={`${stat.value}${stat.suffix ?? ""} ${stat.label}`}
          className="group relative flex flex-col gap-1 bg-ink px-5 py-6 transition-transform duration-300 ease-out hover:z-10 hover:-translate-y-1 hover:bg-[#101011] hover:shadow-[inset_0_0_0_1px_rgba(198,241,53,0.4),0_14px_40px_-12px_rgba(198,241,53,0.25)] motion-reduce:transform-none md:px-8"
        >
          <span
            data-count={stat.value}
            data-decimals={stat.decimals ?? 0}
            data-suffix={stat.suffix ?? ""}
            className="font-display text-3xl font-semibold text-acid tabular-nums md:text-4xl"
          >
            0
          </span>
          <span className="mono-label flex items-center gap-1.5 text-muted transition-colors group-hover:text-paper">
            {stat.label}
            <span
              aria-hidden="true"
              className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
            >
              {stat.external ? "↗" : "→"}
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}
