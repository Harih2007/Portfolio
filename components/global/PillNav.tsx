"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/data";

// All five links cannot fit beside the résumé button on a phone, so the pill
// keeps the three key destinations there. The rest are a scroll away.
const COMPACT_HIDDEN = new Set<string>(["#experience", "#about"]);

export default function PillNav() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("hero-sentinel");
    if (!sentinel) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { rootMargin: "-10% 0px 0px 0px" },
    );
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label="Primary"
      className={`fixed inset-x-3 top-4 z-[140] flex justify-center transition-all duration-500 ease-out ${
        visible ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
      } pointer-events-none`}
    >
      <div
        className={`flex max-w-full items-center gap-1 rounded-full border border-hairline bg-ink/70 py-1.5 pl-2 pr-1.5 backdrop-blur-md md:gap-2 md:pl-4 ${
          visible ? "pointer-events-auto" : ""
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={`mono-label rounded-full px-2 py-1.5 text-paper/70 transition-colors hover:text-acid md:px-2.5 ${
              COMPACT_HIDDEN.has(link.href) ? "hidden sm:block" : ""
            }`}
          >
            {link.label}
          </a>
        ))}
        <a
          href={site.resumePath}
          download
          className="mono-label rounded-full bg-acid px-3 py-1.5 font-semibold text-ink transition-transform hover:scale-105"
        >
          Résumé ↓
        </a>
      </div>
    </nav>
  );
}
