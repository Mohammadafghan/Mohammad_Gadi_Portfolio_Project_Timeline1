import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.profile.deleteMany();
  await prisma.education.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.project.deleteMany();
  await prisma.experience.deleteMany();
  await prisma.service.deleteMany();
  await prisma.testimonial.deleteMany();

  await prisma.profile.create({
    data: {
      fullName: "Mohammad Gadi",
      headline: "BCS Student & Full-Stack Web Developer",
      tagline:
        "Building clean, dependable web applications with Next.js, TypeScript, and relational databases.",
      bio: "I am Mohammad Gadi, a Bachelor of Computer Science (VII Semester) student at IMSciences focused on full-stack web engineering, clean UI architecture, and database-backed applications. This portfolio presents verified skills, clearly categorized projects, and direct ways to collaborate.",
      location: "Peshawar, Pakistan",
      availability: "Open to internships, junior roles & select freelance work",
      email: "contact@mohammadgadi.dev",
      githubUrl: "https://github.com/mohammadgadi",
      linkedinUrl: "https://linkedin.com/in/mohammadgadi",
      cvPath: "/api/cv",
      avatarPath: "/images/profile.jpg",
    },
  });

  await prisma.education.create({
    data: {
      degree: "Bachelor of Computer Science (BCS)",
      semester: "VII Semester (In Progress)",
      institution: "Institute of Management Sciences (IMSciences)",
      period: "2023 – Present",
      location: "Peshawar, Pakistan",
      highlights:
        "Coursework in Software Engineering, Database Management Systems, Web Technologies, Data Structures & Algorithms, and Operating Systems.",
      verified: true,
      sortOrder: 1,
    },
  });

  const skills = [
    { name: "Next.js (App Router)", category: "Frontend", level: "Core", verified: true, sortOrder: 1 },
    { name: "React & TypeScript", category: "Frontend", level: "Core", verified: true, sortOrder: 2 },
    { name: "Tailwind CSS", category: "Frontend", level: "Core", verified: true, sortOrder: 3 },
    { name: "HTML5 & Responsive UI", category: "Frontend", level: "Core", verified: true, sortOrder: 4 },
    { name: "Node.js & REST APIs", category: "Backend & Database", level: "Core", verified: true, sortOrder: 5 },
    { name: "Prisma ORM", category: "Backend & Database", level: "Core", verified: true, sortOrder: 6 },
    { name: "SQLite & PostgreSQL", category: "Backend & Database", level: "Intermediate", verified: true, sortOrder: 7 },
    { name: "Zod Schema Validation", category: "Backend & Database", level: "Intermediate", verified: true, sortOrder: 8 },
    { name: "Git & GitHub", category: "Tools & Workflow", level: "Core", verified: true, sortOrder: 9 },
    { name: "Software Requirements (SRS)", category: "Tools & Workflow", level: "Core", verified: true, sortOrder: 10 },
  ];

  await prisma.skill.createMany({ data: skills });

  // Important content rule from Project_Timeline.md:
  // Clearly distinguish ACADEMIC, PERSONAL, FREELANCE, and COMMERCIAL projects,
  // and only mark genuinely verified items as verified: true before public launch.
  await prisma.project.createMany({
    data: [
      {
        slug: "portfolio-platform-release-1",
        title: "Personal Portfolio & Inquiry Platform",
        summary:
          "Full-stack Next.js portfolio built on a structured 24-week SRS and phased release roadmap.",
        description:
          "Architected with Next.js App Router, TypeScript, Tailwind CSS, Prisma ORM, and Zod validation. Designed for progressive expansion from a public portfolio (Release 1) into an admin CMS (Release 2) and client portal (Release 3).",
        category: "PERSONAL",
        techStack: "Next.js,TypeScript,Tailwind CSS,Prisma,SQLite,Zod",
        repoUrl: "https://github.com/mohammadgadi",
        evidenceNote: "Includes Project_Timeline.md, Milestone_Tracker.csv, and live Prisma schema.",
        featured: true,
        verified: true,
        sortOrder: 1,
      },
      {
        slug: "academic-project-template",
        title: "[Replace with Verified IMSciences Academic Project]",
        summary:
          "Placeholder academic project entry — replace with your verified BCS coursework project, repo link, and screenshots before launch.",
        description:
          "Document the problem statement, database design, implemented modules, and testing results from your BCS semester coursework at IMSciences.",
        category: "ACADEMIC",
        techStack: "React,Node.js,SQL",
        evidenceNote: "Pending final project repository link and screenshots.",
        featured: false,
        verified: false,
        sortOrder: 2,
      },
    ],
  });

  await prisma.experience.createMany({
    data: [
      {
        role: "BCS Student Developer (Academic & Self-Directed Projects)",
        organization: "IMSciences",
        workType: "ACADEMIC",
        period: "2023 – Present",
        location: "Peshawar, Pakistan",
        description:
          "Designing and implementing full-stack web and database coursework projects, authoring software requirement specifications (SRS), and practicing Git-based development workflows.",
        verified: true,
        sortOrder: 1,
      },
    ],
  });

  await prisma.service.createMany({
    data: [
      {
        title: "Portfolio & Business Websites",
        summary:
          "Responsive, fast, SEO-ready websites built with Next.js and Tailwind CSS.",
        deliverables: "Custom responsive UI, metadata & OpenGraph setup, deployment configuration",
        sortOrder: 1,
      },
      {
        title: "Full-Stack Web Applications",
        summary:
          "Database-backed web applications with validated APIs and clean relational schemas.",
        deliverables: "Next.js App Router, Prisma ORM database models, validated REST endpoints",
        sortOrder: 2,
      },
      {
        title: "UI Implementation & Refactoring",
        summary:
          "Converting wireframes or Figma designs into accessible, maintainable React components.",
        deliverables: "Reusable TypeScript components, mobile-first layouts, accessibility checks",
        sortOrder: 3,
      },
    ],
  });

  // Testimonials remain unpublished until genuine, verified testimonials are collected
  // per Project_Timeline.md Strategic Recommendation & Important Content Rule.
  await prisma.testimonial.create({
    data: {
      authorName: "Verified Client / Faculty Reviewer",
      authorRole: "Pending Real Testimonial",
      organization: "To be added after real collaboration",
      quote:
        "Genuine testimonials will be published here once collected from completed collaborations or academic project supervisors.",
      relationship: "Placeholder",
      verified: false,
      published: false,
      sortOrder: 1,
    },
  });

  console.log("Database seeded successfully for Release 1.");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
