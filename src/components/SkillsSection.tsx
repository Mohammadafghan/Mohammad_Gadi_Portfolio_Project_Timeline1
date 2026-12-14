import { CheckCircle2 } from "lucide-react";
import type { PortfolioData } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/SectionHeading";

interface SkillsSectionProps {
  skills: PortfolioData["skills"];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const grouped = skills.reduce<Record<string, PortfolioData["skills"]>>((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <section id="skills" className="border-b border-slate-800/80 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Verified Stack & Capabilities"
          description="Core technologies actively used in coursework, personal builds, and full-stack development."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(grouped).map(([category, items]) => (
            <div
              key={category}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-400">
                {category}
              </h3>
              <ul className="mt-4 space-y-3">
                {items.map((skill) => (
                  <li
                    key={skill.id}
                    className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-950/60 px-3.5 py-2.5"
                  >
                    <span className="flex items-center gap-2 text-sm font-medium text-slate-100">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      {skill.name}
                    </span>
                    <span className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                      {skill.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
