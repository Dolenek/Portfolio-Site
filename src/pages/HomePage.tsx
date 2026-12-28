import { ContactSection } from "../components/sections/ContactSection";
import { HeroSection } from "../components/sections/HeroSection";
import { ProjectsSection } from "../components/sections/ProjectsSection";
import { SkillsSection } from "../components/sections/SkillsSection";

export function HomePage() {
  return (
    <div className="space-y-28 pb-24 sm:space-y-32">
      <HeroSection />
      <div className="projects-section-band">
        <ProjectsSection />
      </div>
      <SkillsSection />
      <ContactSection />
    </div>
  );
}
