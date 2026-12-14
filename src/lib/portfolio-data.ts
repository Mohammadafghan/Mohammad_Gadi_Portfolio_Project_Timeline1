import { prisma } from "@/lib/prisma";

export interface PortfolioData {
  profile: {
    fullName: string;
    headline: string;
    tagline: string;
    bio: string;
    location: string;
    availability: string;
    email: string;
    githubUrl: string;
    linkedinUrl: string;
    cvPath: string;
    avatarPath: string;
  };
  education: Array<{
    id: string;
    degree: string;
    semester: string;
    institution: string;
    period: string;
    location: string;
    highlights: string;
    verified: boolean;
  }>;
  skills: Array<{
    id: string;
    name: string;
    category: string;
    level: string;
    verified: boolean;
  }>;
  projects: Array<{
    id: string;
    slug: string;
    title: string;
    summary: string;
    description: string;
    category: string;
    techStack: string;
    repoUrl: string | null;
    liveUrl: string | null;
    evidenceNote: string | null;
    featured: boolean;
    verified: boolean;
  }>;
  experiences: Array<{
    id: string;
    role: string;
    organization: string;
    workType: string;
    period: string;
    location: string;
    description: string;
    verified: boolean;
  }>;
  services: Array<{
    id: string;
    title: string;
    summary: string;
    deliverables: string;
  }>;
  testimonials: Array<{
    id: string;
    authorName: string;
    authorRole: string;
    organization: string;
    quote: string;
    relationship: string;
    verified: boolean;
    published: boolean;
  }>;
}

const FALLBACK_DATA: PortfolioData = {
  profile: {
    fullName: "Mohammad Gadi",
    headline: "BCS Student & Full-Stack Web Developer",
    tagline:
      "Building clean, dependable web applications with Next.js, TypeScript, and relational databases.",
    bio: "I am Mohammad Gadi, a Bachelor of Computer Science (VII Semester) student at IMSciences focused on full-stack web engineering, clean UI architecture, and database-backed applications.",
    location: "Peshawar, Pakistan",
    availability: "Open to internships, junior roles & select freelance work",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@mohammadgadi.dev",
    githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/mohammadgadi",
    linkedinUrl:
      process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://linkedin.com/in/mohammadgadi",
    cvPath: "/api/cv",
    avatarPath: "/images/profile.jpg",
  },
  education: [
    {
      id: "fallback-edu-1",
      degree: "Bachelor of Computer Science (BCS)",
      semester: "VII Semester (In Progress)",
      institution: "Institute of Management Sciences (IMSciences)",
      period: "2023 – Present",
      location: "Peshawar, Pakistan",
      highlights:
        "Coursework in Software Engineering, Database Management Systems, Web Technologies, Data Structures & Algorithms, and Operating Systems.",
      verified: true,
    },
  ],
  skills: [
    { id: "s1", name: "Next.js (App Router)", category: "Frontend", level: "Core", verified: true },
    { id: "s2", name: "React & TypeScript", category: "Frontend", level: "Core", verified: true },
    { id: "s3", name: "Tailwind CSS", category: "Frontend", level: "Core", verified: true },
    { id: "s4", name: "Node.js & REST APIs", category: "Backend & Database", level: "Core", verified: true },
    { id: "s5", name: "Prisma ORM", category: "Backend & Database", level: "Core", verified: true },
    { id: "s6", name: "SQLite & PostgreSQL", category: "Backend & Database", level: "Intermediate", verified: true },
    { id: "s7", name: "Git & GitHub", category: "Tools & Workflow", level: "Core", verified: true },
  ],
  projects: [
    {
      id: "p1",
      slug: "portfolio-platform-release-1",
      title: "Personal Portfolio & Inquiry Platform",
      summary:
        "Full-stack Next.js portfolio built on a structured 24-week SRS and phased release roadmap.",
      description:
        "Architected with Next.js App Router, TypeScript, Tailwind CSS, Prisma ORM, and Zod validation.",
      category: "PERSONAL",
      techStack: "Next.js,TypeScript,Tailwind CSS,Prisma,SQLite,Zod",
      repoUrl: "https://github.com/mohammadgadi",
      liveUrl: null,
      evidenceNote: "Includes Project_Timeline.md, Milestone_Tracker.csv, and live Prisma schema.",
      featured: true,
      verified: true,
    },
  ],
  experiences: [
    {
      id: "e1",
      role: "BCS Student Developer (Academic & Self-Directed Projects)",
      organization: "IMSciences",
      workType: "ACADEMIC",
      period: "2023 – Present",
      location: "Peshawar, Pakistan",
      description:
        "Designing and implementing full-stack web and database coursework projects and practicing Git-based workflows.",
      verified: true,
    },
  ],
  services: [
    {
      id: "srv1",
      title: "Portfolio & Business Websites",
      summary: "Responsive, fast, SEO-ready websites built with Next.js and Tailwind CSS.",
      deliverables: "Custom responsive UI, metadata & OpenGraph setup, deployment configuration",
    },
    {
      id: "srv2",
      title: "Full-Stack Web Applications",
      summary: "Database-backed web applications with validated APIs and clean relational schemas.",
      deliverables: "Next.js App Router, Prisma ORM database models, validated REST endpoints",
    },
  ],
  testimonials: [],
};

/**
 * Loads portfolio data from SQLite/PostgreSQL via Prisma.
 * Falls back cleanly to baseline verified data if the database is not yet initialized.
 */
export async function getPortfolioData(): Promise<PortfolioData> {
  try {
    const [profile, education, skills, projects, experiences, services, testimonials] =
      await Promise.all([
        prisma.profile.findFirst(),
        prisma.education.findMany({ orderBy: { sortOrder: "asc" } }),
        prisma.skill.findMany({
          where: { verified: true },
          orderBy: { sortOrder: "asc" },
        }),
        prisma.project.findMany({ orderBy: { sortOrder: "asc" } }),
        prisma.experience.findMany({ orderBy: { sortOrder: "asc" } }),
        prisma.service.findMany({ orderBy: { sortOrder: "asc" } }),
        prisma.testimonial.findMany({
          where: { published: true, verified: true },
          orderBy: { sortOrder: "asc" },
        }),
      ]);

    if (!profile) {
      return FALLBACK_DATA;
    }

    return {
      profile,
      education: education.length > 0 ? education : FALLBACK_DATA.education,
      skills: skills.length > 0 ? skills : FALLBACK_DATA.skills,
      projects,
      experiences,
      services,
      testimonials,
    };
  } catch {
    return FALLBACK_DATA;
  }
}
