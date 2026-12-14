import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getPortfolioData } from "@/lib/portfolio-data";

/**
 * Serves public/cv/Mohammad_Gadi_CV.pdf if present.
 * Otherwise generates a clean plain-text CV summary from verified database records
 * so the Download CV action never returns 404 during setup.
 */
export async function GET() {
  const pdfPath = path.join(process.cwd(), "public", "cv", "Mohammad_Gadi_CV.pdf");

  try {
    const pdfBuffer = await fs.readFile(pdfPath);
    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Mohammad_Gadi_CV.pdf"',
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    const data = await getPortfolioData();
    const lines = [
      data.profile.fullName.toUpperCase(),
      data.profile.headline,
      `${data.profile.location} | ${data.profile.email}`,
      `GitHub: ${data.profile.githubUrl}`,
      `LinkedIn: ${data.profile.linkedinUrl}`,
      "",
      "SUMMARY",
      data.profile.bio,
      "",
      "EDUCATION",
      ...data.education.map(
        (edu) =>
          `- ${edu.degree} (${edu.semester}) — ${edu.institution} (${edu.period})\n  ${edu.highlights}`
      ),
      "",
      "VERIFIED TECHNICAL SKILLS",
      ...data.skills.map((skill) => `- ${skill.name} [${skill.category} · ${skill.level}]`),
      "",
      "PROJECTS",
      ...data.projects
        .filter((p) => p.verified)
        .map(
          (project) =>
            `- ${project.title} (${project.category})\n  ${project.summary}\n  Stack: ${project.techStack}`
        ),
      "",
      "(Note: Place public/cv/Mohammad_Gadi_CV.pdf in the project to serve your formatted PDF CV.)",
    ];

    return new NextResponse(lines.join("\n"), {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Content-Disposition": 'attachment; filename="Mohammad_Gadi_CV.txt"',
      },
    });
  }
}
