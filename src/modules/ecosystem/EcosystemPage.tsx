import { Container } from "@/components/ui/Container";
import { projectCategories, projects } from "@/config/home-data";

export function EcosystemPage() {
  return (
    <main id="main-content" tabIndex={-1} className="flex-1 py-10 sm:py-16">
      <Container>
        <div className="rounded-3xl bg-linear-to-br from-[#07152f] to-[#174797] p-7 text-white shadow-xl sm:p-12">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">SoftWorks Ecosystem</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-blue-100">
            A project overview spanning local government workflows, small business operations, event management, and web development.
          </p>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <li key={project.id} className="portfolio-card flex flex-col">
              <p className="text-sm font-semibold text-blue-700 dark:text-sky-300">{project.categoryDetail ?? projectCategories[project.category]}</p>
              <h2 className="mt-2 text-xl font-semibold">{project.name}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-slate-600 dark:text-slate-300">{project.description}</p>
              {project.demo ? (
                <a href={`/developer#demo-${project.id}`} aria-label={`Demonstration details for ${project.name}`} className="button-secondary mt-5 self-start">Demonstration details</a>
              ) : (
                <a href={`/developer#${project.id}`} className="button-secondary mt-5 self-start">View Project</a>
              )}
            </li>
          ))}
        </ul>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Preserve the destination fragment across routes. */}
        <a href="/developer#featured-projects" className="button-primary mt-8">Back to Portfolio</a>
      </Container>
    </main>
  );
}
