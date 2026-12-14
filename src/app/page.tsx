import { AboutEducationSection } from "@/components/AboutEducationSection";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SkillsSection } from "@/components/SkillsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { getPortfolioData } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getPortfolioData();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        fullName={data.profile.fullName}
        githubUrl={data.profile.githubUrl}
        linkedinUrl={data.profile.linkedinUrl}
        cvPath={data.profile.cvPath}
        avatarPath={data.profile.avatarPath}
      />

      <main id="main-content" className="flex-1">
        <HeroSection profile={data.profile} />
        <AboutEducationSection profile={data.profile} education={data.education} />
        <SkillsSection skills={data.skills} />
        <ProjectsSection projects={data.projects} />
        <ExperienceSection experiences={data.experiences} />
        <ServicesSection services={data.services} />
        <TestimonialsSection testimonials={data.testimonials} />
        <ContactSection
          email={data.profile.email}
          githubUrl={data.profile.githubUrl}
          linkedinUrl={data.profile.linkedinUrl}
        />
      </main>

      <Footer
        fullName={data.profile.fullName}
        email={data.profile.email}
        githubUrl={data.profile.githubUrl}
        linkedinUrl={data.profile.linkedinUrl}
      />
    </div>
  );
}
