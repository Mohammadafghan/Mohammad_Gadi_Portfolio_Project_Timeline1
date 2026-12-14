import Image from "next/image";
import { ArrowRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import type { PortfolioData } from "@/lib/portfolio-data";

interface HeroSectionProps {
  profile: PortfolioData["profile"];
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-800/80 py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 h-96 bg-gradient-to-b from-brand-600/20 via-brand-500/5 to-transparent blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {profile.availability}
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {profile.fullName}
          </h1>

          <p className="mt-3 text-lg font-semibold text-brand-400 sm:text-xl">
            {profile.headline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-brand-500" />
              {profile.location}
            </span>
            <span className="text-slate-700">·</span>
            <span>BCS, VII Semester · IMSciences</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition-colors hover:bg-brand-500"
            >
              Get in Touch
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-600 hover:bg-slate-800"
            >
              View Projects
            </a>

            <a
              href={profile.cvPath}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-white"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-xs sm:max-w-sm">
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-brand-600/40 via-sky-400/20 to-emerald-500/30 blur-lg"
            />
            <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 p-2 shadow-2xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-slate-100">
                <Image
                  src={profile.avatarPath}
                  alt={`${profile.fullName} portrait`}
                  fill
                  priority
                  sizes="(max-width: 640px) 320px, 384px"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between px-3 py-3 text-xs">
                <span className="font-semibold text-white">{profile.fullName}</span>
                <span className="font-mono text-[11px] text-slate-400">IMSciences · BCS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
