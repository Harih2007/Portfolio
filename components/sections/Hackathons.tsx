import { featuredHackathon, hackathons } from "@/lib/data";
import SectionHeader from "@/components/global/SectionHeader";
import Reveal from "@/components/global/Reveal";
import Radar from "@/components/ambient/Radar";
import ProjectScene from "@/components/scenes/ProjectScene";
import HobbyParticles from "@/components/ambient/HobbyParticles";

export default function Hackathons() {
  return (
    <section
      id="hackathons"
      aria-label="Hackathons"
      className="relative overflow-hidden px-5 py-24 md:px-10 md:py-36"
    >
      <Radar className="-right-[18%] -top-[6%] w-[min(900px,120vw)] opacity-60" />
      <HobbyParticles theme="badminton" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeader number="06" eyebrow="THE TROPHY ROOM" title="Hackathons" />

        {/* Featured: the win */}
        <Reveal>
          <article className="relative overflow-hidden rounded-[28px] border border-hairline bg-[#121214]">
            <div className="grid gap-8 p-6 md:grid-cols-[1.15fr_1fr] md:gap-10 md:p-12">
              <div className="flex flex-col">
                <span className="mono-label text-acid">
                  ✦ {featuredHackathon.prize.toUpperCase()}
                </span>
                <h3 className="mt-5 font-display text-[clamp(44px,7vw,110px)] font-bold leading-[0.9] tracking-[-0.03em] text-paper">
                  <a
                    href={featuredHackathon.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-acid"
                  >
                    {featuredHackathon.project}
                  </a>
                </h3>
                <p className="mt-3 font-display text-xl font-medium text-paper/85">
                  “{featuredHackathon.pitch}”
                </p>
                <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted">
                  {featuredHackathon.description}
                </p>
                <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-hairline pt-6 sm:grid-cols-[auto_1fr]">
                  <div>
                    <dt className="mono-label text-muted">EVENT</dt>
                    <dd className="mt-1.5 font-display text-lg font-semibold text-paper">
                      {featuredHackathon.event}
                    </dd>
                  </div>
                  <div>
                    <dt className="mono-label text-muted">FIELD</dt>
                    <dd className="mono-label mt-2.5 text-paper/75">{featuredHackathon.context}</dd>
                  </div>
                </dl>
                <div className="mt-auto flex flex-wrap items-center gap-6 pt-8">
                  <a
                    href={featuredHackathon.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-label text-paper underline decoration-hairline underline-offset-4 transition-colors hover:text-acid"
                  >
                    Repo ↗
                  </a>
                  <a
                    href={featuredHackathon.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN ↗"
                    className="mono-label text-paper underline decoration-hairline underline-offset-4 transition-colors hover:text-acid"
                  >
                    Live ↗
                  </a>
                </div>
              </div>
              <a
                href={featuredHackathon.repo}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VIEW ↗"
                aria-label={`${featuredHackathon.project} on GitHub`}
                className="group relative block aspect-[10/9] overflow-hidden rounded-2xl border border-hairline md:aspect-auto md:h-full md:min-h-[420px]"
              >
                <div className="absolute inset-0 transition-transform duration-700 ease-out will-change-transform group-hover:scale-105">
                  <ProjectScene scene={featuredHackathon.scene} label={featuredHackathon.sceneAlt} />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(18,18,20,0.6),transparent_30%,transparent_78%,rgba(18,18,20,0.55))]"
                />
                <span className="mono-label absolute left-5 top-5 text-paper/50" aria-hidden="true">
                  {featuredHackathon.project.toUpperCase()} — BUILT IN 24H
                </span>
              </a>
            </div>
          </article>
        </Reveal>

        {/* Index list */}
        <ul className="mt-16 border-t border-hairline md:mt-20">
          {hackathons.map((row, i) => (
            <Reveal key={row.name} delay={i * 0.05}>
              <li className="row-sweep group grid grid-cols-[auto_1fr_auto] items-baseline gap-4 border-b border-hairline px-2 py-6 transition-colors md:grid-cols-[80px_1fr_1fr_auto] md:px-4 md:py-7">
                <span className="mono-label text-muted transition-colors group-hover:text-ink/70">
                  {row.year}
                </span>
                <h4 className="font-display text-xl font-semibold tracking-[-0.01em] text-paper transition-colors group-hover:text-ink md:text-3xl">
                  {row.name}
                </h4>
                <p className="mono-label hidden text-muted transition-colors group-hover:text-ink/70 md:block">
                  {row.note}
                </p>
                <span
                  aria-hidden="true"
                  className="text-xl text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-ink"
                >
                  →
                </span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
