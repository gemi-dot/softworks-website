import { Container } from "@/components/ui/Container";
import { DownloadCVLink } from "@/components/ui/DownloadCVLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

const opportunities = [
  "AI-Assisted Software Development",
  "AI Workflow Automation",
  "Data Cleaning and Data Management",
  "Business Process Automation",
  "Junior Full-Stack Development",
  "Software Testing and Implementation",
  "Business Systems Development",
];

export function ContactSection() {
  return (
    <section id="contact" className="section-divider scroll-mt-20 py-12 sm:py-16">
      <Container>
        <div className="portfolio-card grid gap-8 md:grid-cols-[1.3fr_1fr] lg:gap-12">
          <div>
            <SectionHeading title="Employment Inquiries" />
            <p className="mt-4 font-semibold text-blue-800 dark:text-sky-200">{siteConfig.role}</p>
            <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">Business Systems | Data Management | Workflow Automation</p>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
              I&apos;m seeking remote software development roles where I can apply my programming background, business systems experience, and AI-assisted development skills.
            </p>
            <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-200">Philippines · UTC+8</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={`mailto:${siteConfig.email}`} className="button-primary">Email Me</a>
              <DownloadCVLink className="button-secondary" />
              <a href={siteConfig.github} className="button-secondary">GitHub Profile</a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Roles and Areas of Interest</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700 marker:text-blue-600 dark:text-slate-300 dark:marker:text-sky-400">
              {opportunities.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href="#featured-projects" className="button-secondary">View Project Portfolio</a>
              <a href="#workflow" className="button-secondary">View AI-Assisted Development Workflow</a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
