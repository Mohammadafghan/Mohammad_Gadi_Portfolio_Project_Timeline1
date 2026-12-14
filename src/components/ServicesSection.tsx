import { Layers } from "lucide-react";
import type { PortfolioData } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/SectionHeading";

interface ServicesSectionProps {
  services: PortfolioData["services"];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-slate-800/80 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Services"
          title="How I Can Help"
          description="Focused web development capabilities for internships, teams, and select freelance engagements."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600/15 text-brand-400">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{service.summary}</p>
              </div>

              <div className="mt-6 border-t border-slate-800 pt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Deliverables
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {service.deliverables}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
