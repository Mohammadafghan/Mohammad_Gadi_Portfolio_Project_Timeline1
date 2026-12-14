import { Briefcase, CheckCircle2 } from "lucide-react";
import type { PortfolioData } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/SectionHeading";

interface ExperienceSectionProps {
  experiences: PortfolioData["experiences"];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  return (
    <section id="experience" className="border-b border-slate-800/80 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Development & Academic Experience"
          description="Documented software engineering experience across academic coursework and practical projects."
        />

        <div className="space-y-4">
          {experiences.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-brand-500" />
                    <h3 className="text-base font-bold text-white sm:text-lg">{item.role}</h3>
                  </div>
                  <p className="mt-1 text-sm font-medium text-brand-400">
                    {item.organization} · {item.location}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                    {item.workType}
                  </span>
                  <span className="text-xs text-slate-400">{item.period}</span>
                  {item.verified && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
