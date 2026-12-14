import { CheckCircle2, GraduationCap, User } from "lucide-react";
import type { PortfolioData } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/SectionHeading";

interface AboutEducationSectionProps {
  profile: PortfolioData["profile"];
  education: PortfolioData["education"];
}

export function AboutEducationSection({ profile, education }: AboutEducationSectionProps) {
  return (
    <section id="about" className="border-b border-slate-800/80 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About & Education"
          title="Background & Academic Foundation"
          description="Grounded in computer science fundamentals and practical full-stack engineering."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
              <User className="h-4 w-4 text-brand-500" />
              About {profile.fullName}
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              {profile.bio}
            </p>
            <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-xs leading-relaxed text-slate-400">
              <span className="font-semibold text-slate-200">Transparency Commitment: </span>
              All skills, projects, and experience listed on this site are categorized honestly
              (Academic, Personal, Freelance, or Commercial) and backed by verifiable evidence.
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <GraduationCap className="h-5 w-5 text-brand-500" />
                    <h3 className="text-base font-semibold text-white sm:text-lg">
                      {edu.degree}
                    </h3>
                  </div>
                  {edu.verified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm font-medium text-brand-400">
                  {edu.institution} · {edu.semester}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {edu.period} · {edu.location}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {edu.highlights}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
