import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProjectDemoAction, projects } from "@/config/home-data";

export function BookDemoSection() {
  return (
    <section id="book-demo" className="section-divider py-12 sm:py-16">
      <Container>
        <SectionHeading title="Project Demonstrations" />
        <ul className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5 dark:divide-slate-700 dark:border-slate-700 dark:bg-slate-900 sm:px-7">
          {projects.map((project) => {
            const action = getProjectDemoAction(project);
            if (!action) return null;

            const demo = project.demo;
            return (
              <li key={project.id} id={`demo-${project.id}`} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-semibold">{project.name}</h3>
                  {project.statusLabel ? (
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{project.statusLabel}</p>
                  ) : null}
                  {demo && "description" in demo ? (
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{demo.description}</p>
                  ) : null}
                </div>
                <a href={action.href} className="button-secondary shrink-0 self-start sm:self-auto">{action.label}</a>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
