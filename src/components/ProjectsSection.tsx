"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, ExternalLink, FolderGit2 } from "lucide-react";
import type { PortfolioData } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/SectionHeading";

interface ProjectsSectionProps {
  projects: PortfolioData["projects"];
}

const CATEGORY_OPTIONS = ["ALL", "PERSONAL", "ACADEMIC", "FREELANCE", "COMMERCIAL"] as const;

const CATEGORY_LABELS: Record<string, string> = {
  ALL: "All Projects",
  PERSONAL: "Personal",
  ACADEMIC: "Academic",
  FREELANCE: "Freelance",
  COMMERCIAL: "Commercial",
};

const CATEGORY_BADGE_STYLES: Record<string, string> = {
  PERSONAL: "border-sky-500/30 bg-sky-500/10 text-sky-300",
  ACADEMIC: "border-violet-500/30 bg-violet-500/10 text-violet-300",
  FREELANCE: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  COMMERCIAL: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const filtered =
    selectedCategory === "ALL"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="border-b border-slate-800/80 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Portfolio"
            title="Projects & Evidence"
            description="Each project is explicitly labeled as Personal, Academic, Freelance, or Commercial with supporting repository or deployment evidence."
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-10 flex flex-wrap gap-2"
          >
            {CATEGORY_OPTIONS.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-brand-600 text-white"
                      : "border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  {CATEGORY_LABELS[category]}
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/30 p-8 text-center text-sm text-slate-400">
            No {CATEGORY_LABELS[selectedCategory].toLowerCase()} projects published yet.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((project) => {
              const stack = project.techStack
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean);

              return (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-colors hover:border-slate-700"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                          CATEGORY_BADGE_STYLES[project.category] ??
                          "border-slate-700 bg-slate-800 text-slate-300"
                        }`}
                      >
                        {CATEGORY_LABELS[project.category] ?? project.category}
                      </span>

                      {project.verified ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-300">
                          <AlertCircle className="h-3.5 w-3.5" />
                          Draft Template
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-white">{project.title}</h3>
                    <p className="mt-2 text-sm text-slate-300">{project.summary}</p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      {project.description}
                    </p>

                    {project.evidenceNote && (
                      <p className="mt-3 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs text-slate-400">
                        <span className="font-semibold text-slate-300">Evidence: </span>
                        {project.evidenceNote}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap gap-2">
                      {stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-800 pt-4 text-xs font-medium">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        Source Code
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-brand-400 transition-colors hover:text-brand-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
