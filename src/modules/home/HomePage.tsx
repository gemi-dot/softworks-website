import {
  AboutSection,
  BookDemoSection,
  ContactSection,
  DevelopmentWorkflowSection,
  FeaturedProjectsSection,
  HeroSection,
  TechnologyExperienceSection,
} from "./sections";

export function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="flex-1">
      <HeroSection />
      <AboutSection />
      <FeaturedProjectsSection />
      <BookDemoSection />
      <DevelopmentWorkflowSection />
      <TechnologyExperienceSection />
      <ContactSection />
    </main>
  );
}
