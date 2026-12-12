import { certifications, writing } from "@/lib/data";
import SectionHeader from "@/components/global/SectionHeader";
import Reveal from "@/components/global/Reveal";

export default function Certifications() {
  return (
    <section
      id="certifications"
      aria-label="Certifications and writing"
      className="px-5 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader number="08" eyebrow="PROOF OF WORK" title="Certifications & writing" />

        <ul className="border-t border-hairline">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 0.04}>
              <li className="grid grid-cols-1 gap-1 border-b border-hairline px-2 py-6 transition-colors hover:bg-white/[0.02] md:grid-cols-[1.6fr_1fr_auto] md:items-baseline md:gap-6 md:px-4">
                <h3 className="font-display text-lg font-medium text-paper md:text-xl">
                  {cert.title}
                </h3>
                <p className="mono-label text-muted">{cert.issuer}</p>
                <p className="mono-label text-muted md:text-right">{cert.date}</p>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-16">
          <p className="mono-label mb-4 text-acid">WRITING</p>
          <a
            href={writing.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="READ ↗"
            className="group block rounded-2xl border border-hairline bg-white/[0.02] p-6 transition-colors hover:border-acid/40 md:p-8"
          >
            <h3 className="max-w-3xl font-display text-xl font-semibold leading-snug tracking-[-0.01em] text-paper transition-colors group-hover:text-acid md:text-2xl">
              {writing.title}
            </h3>
            <p className="mono-label mt-4 text-muted">
              {writing.outlet.toUpperCase()} — {writing.date.toUpperCase()}
            </p>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
