import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const skillGroups = [
  {
    title: "AI-Assisted Development",
    tools: "ChatGPT, Codex, prompt engineering, AI-assisted debugging, workflow planning",
    experience: "I use these tools to plan changes, scope implementation, and troubleshoot. I’m continuing to develop my approach to repeatable AI workflow automation with review checkpoints.",
    links: [{ href: "#workflow", label: "Development Workflow" }],
  },
  {
    title: "Web Application Development",
    tools: "Python, Django, Django REST Framework, Next.js, HTML and CSS, Bootstrap",
    experience: "My projects include Django applications and APIs, Next.js web interfaces, and Bootstrap templates for operational screens.",
    links: [{ href: "#bims", label: "BIMS" }, { href: "#water-refilling", label: "Water Refilling Station" }],
  },
  {
    title: "Database and Data Management",
    tools: "SQL, SQLite, Microsoft Access, Microsoft Excel, data cleaning and validation",
    experience: "I use SQL and SQLite for project data, and Excel to prepare and validate imports. Microsoft Access is part of my earlier business systems experience.",
    links: [{ href: "#bims", label: "BIMS" }],
  },
  {
    title: "Business Process Automation",
    tools: "Requirements analysis, inventory and transaction systems, registration systems, reporting, data import workflows",
    experience: "I translate operating requirements into application workflows, including stock movements and sales, tournament registration, and reviewable data imports.",
    links: [{ href: "#water-refilling", label: "Water Refilling Station" }, { href: "#srb-tournament", label: "SRB Tournament" }],
  },
  {
    title: "Development and Deployment",
    tools: "VS Code, Git and GitHub, Vercel, Render, Docker",
    experience: "I use VS Code and Git for local development and review, GitHub for source control, and Vercel and Render for hosted demos. My Docker experience covers basic container-based development setups.",
    links: [{ href: "#book-demo", label: "Project Demonstrations" }],
  },
  {
    title: "Traditional Programming Background",
    tools: "COBOL, business systems development, telecommunications experience",
    experience: "My earlier work with COBOL, business systems, and telecommunications setup shapes how I approach operational records and business rules today.",
    links: [{ href: "#about", label: "About Me" }],
  },
];

export function TechnologyExperienceSection() {
  return (
    <section id="skills" className="section-divider scroll-mt-20 py-12 sm:py-16">
      <Container>
        <SectionHeading title="Technical Skills" />
        <h3 className="mt-5 text-xl font-semibold">Development Toolkit</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {skillGroups.map(({ title, tools, experience, links }) => (
            <div key={title} className="portfolio-card">
              <h4 className="font-semibold">{title}</h4>
              <p className="mt-2 text-sm font-medium text-blue-800 dark:text-sky-200">{tools}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{experience}</p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-blue-800 dark:text-sky-200">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <a href={href} className="inline-flex min-h-8 items-center rounded-sm underline underline-offset-4">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
