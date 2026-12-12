import { skillGroups } from "@/lib/data";
import SectionHeader from "@/components/global/SectionHeader";
import Reveal from "@/components/global/Reveal";
import DotGrid from "@/components/ambient/DotGrid";

export default function Skills() {
  return (
    <section id="skills" aria-label="Skills" className="relative px-5 py-24 md:px-10 md:py-36">
      <DotGrid />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeader number="07" eyebrow="THE TOOLKIT" title="Skills" />

        <div className="flex flex-col gap-12 md:gap-14">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.label} delay={gi * 0.05}>
              <div className="grid gap-4 border-t border-hairline pt-6 md:grid-cols-[220px_1fr] md:gap-10">
                <h3 className="mono-label pt-2 text-acid">{group.label}</h3>
                <ul className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="pill cursor-default rounded-full border border-hairline px-4 py-2.5 font-mono text-[13px] text-paper/85"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
