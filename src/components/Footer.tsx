import { Github, Linkedin, Mail } from "lucide-react";

interface FooterProps {
  fullName: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

export function Footer({ fullName, email, githubUrl, linkedinUrl }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-sm font-semibold text-white">{fullName}</p>
          <p className="mt-1 text-xs text-slate-400">
            BCS (VII Semester) · IMSciences · Built with Next.js, TypeScript & Prisma
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Mail className="h-3.5 w-3.5" />
            {email}
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Linkedin className="h-3.5 w-3.5" />
            LinkedIn
          </a>
          <span className="text-slate-600">·</span>
          <span>© {year} {fullName}</span>
        </div>
      </div>
    </footer>
  );
}
