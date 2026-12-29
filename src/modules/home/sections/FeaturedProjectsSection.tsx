"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

import { Container } from "@/components/ui/Container";
import { ProjectScreenshot } from "@/components/ui/ProjectScreenshot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProjectDemoAction, projectCategories, projectClassifications, projects } from "@/config/home-data";
import type { ProjectCategory } from "@/types/site";

type PortfolioFilter = ProjectCategory | "all";

const availableCategories = (Object.keys(projectCategories) as ProjectCategory[])
  .filter((category) => projects.some((project) => project.category === category));
const filters: { value: PortfolioFilter; label: string }[] = [
  { value: "all", label: "All Projects" },
  ...availableCategories.map((value) => ({ value, label: projectCategories[value] })),
];

function getProjectAnchor() {
  return document.getElementById(window.location.hash.slice(1));
}

const subscribeToLocalPreview = () => () => {};
const isServerPreview = () => false;

function isLocalPreview() {
  return process.env.NODE_ENV === "development"
    && ["127.0.0.1", "localhost", "[::1]"].includes(window.location.hostname);
}

function LocalDemoLinks() {
  const local = useSyncExternalStore(subscribeToLocalPreview, isLocalPreview, isServerPreview);

  if (process.env.NODE_ENV !== "development" || !local) return null;

  return (
    <div className="flex flex-wrap gap-2">
      <a href="http://127.0.0.1:3010" className="button-secondary">Staff Dashboard (local)</a>
      <a href="http://127.0.0.1:3011" className="button-secondary">Customer Booking Portal (local)</a>
    </div>
  );
}

export function FeaturedProjectsSection() {
  const [filter, setFilter] = useState<PortfolioFilter>("all");
  const visibleCount = filter === "all" ? projects.length : projects.filter(({ category }) => category === filter).length;

  useEffect(() => {
    function revealLinkedProject() {
      const target = getProjectAnchor();
      if (!target) return;

      const hidden = target.closest("article[data-project-category][hidden]");
      if (hidden) flushSync(() => setFilter("all"));

      const details = target.closest<HTMLDetailsElement>("details");
      if (details && !details.open) {
        details.open = true;
        target.scrollIntoView();
      } else if (hidden) {
        target.scrollIntoView();
      }
      if (target.tabIndex === -1 && target.hasAttribute("tabindex")) {
        target.focus({ preventScroll: true });
      }
    }

    revealLinkedProject();
    window.addEventListener("hashchange", revealLinkedProject);
    return () => window.removeEventListener("hashchange", revealLinkedProject);
  }, []);

  function selectFilter(next: PortfolioFilter) {
    const anchoredCategory = getProjectAnchor()?.closest("article[data-project-category]")?.getAttribute("data-project-category");
    if (next !== "all" && anchoredCategory && next !== anchoredCategory) {
      // Clear an anchor the new filter hides so the same link can reveal it again.
      window.history.replaceState(window.history.state, "", "#featured-projects");
    }
    setFilter(next);
  }

  return (
    <section id="featured-projects" className="section-divider py-12 sm:py-16">
      <span id="solution-panel" className="block" />
      <Container>
        <SectionHeading title="Project Portfolio" />
        <div role="group" aria-label="Filter projects by category" className="mt-6 flex flex-wrap gap-2">
          {filters.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              aria-controls="project-results"
              onClick={() => selectFilter(value)}
              className={filter === value ? "button-primary text-sm" : "button-secondary"}
            >
              {label}
            </button>
          ))}
        </div>
        <p role="status" className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          {visibleCount} {visibleCount === 1 ? "project" : "projects"}
        </p>
        <div id="project-results" className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const action = getProjectDemoAction(project);
            const { details, technologies, modules } = project;
            const galleryHref = project.galleryAction && details?.gallery?.length
              ? `#${project.id}-walkthrough`
              : undefined;

            return (
              <article
                key={project.id}
                id={project.id}
                data-project-category={project.category}
                hidden={filter !== "all" && filter !== project.category}
                className="portfolio-card flex flex-col border-t-4 border-t-blue-600 dark:border-t-sky-500"
              >
                {project.screenshot ? (
                  <div id={`${project.id}-screenshot`} className="mb-4">
                    <ProjectScreenshot
                      screenshot={project.screenshot}
                      sizes="(min-width: 1152px) 302px, (min-width: 1024px) 28vw, (min-width: 640px) 42vw, 90vw"
                      triggerLabel={project.details ? "View Screenshot" : undefined}
                    />
                  </div>
                ) : null}
                <p className="text-sm font-semibold text-blue-700 dark:text-sky-300">{project.categoryDetail ?? projectCategories[project.category]}</p>
                <h3 className="mt-3 text-xl font-semibold">{project.name}</h3>
                <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <span>{projectClassifications[project.classification]}</span>
                </p>
                <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">{project.description}</p>
                {project.statusLabel ? (
                  <p className="mt-4 text-sm font-semibold text-slate-700 dark:text-slate-200">{project.statusLabel}</p>
                ) : null}
                {project.verificationSummary ? (
                  <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                    {project.verificationSummary}
                  </p>
                ) : null}
                {galleryHref || project.caseStudyHref || action || project.youtubeUrl || project.repositoryUrl ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {galleryHref ? (
                      <a
                        href={galleryHref}
                        className="button-primary text-sm"
                        onClick={() => {
                          const gallery = document.getElementById(galleryHref.slice(1));
                          const disclosure = gallery?.closest("details");
                          if (disclosure) disclosure.open = true;
                          gallery?.focus({ preventScroll: true });
                        }}
                      >
                        View Screenshots
                      </a>
                    ) : null}
                    {project.caseStudyHref ? (
                      <Link href={project.caseStudyHref} className="button-secondary text-sm">Read Case Study</Link>
                    ) : null}
                    {action ? (
                      <a href={action.href} className={galleryHref ? "button-secondary text-sm" : "button-primary text-sm"}>
                        {action.label}
                      </a>
                    ) : null}
                    {project.youtubeUrl ? (
                      <a href={project.youtubeUrl} className="button-secondary text-sm">Watch on YouTube</a>
                    ) : null}
                    {project.repositoryUrl ? (
                      <a href={project.repositoryUrl} className="button-secondary text-sm">GitHub Repository</a>
                    ) : null}
                  </div>
                ) : null}
                {details || technologies?.length || modules?.length ? (
                  <details className="mt-3">
                    <summary className="button-secondary w-fit cursor-pointer list-none">View Project Details</summary>
                    <div id={`${project.id}-details`} className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {technologies ? (
                        <div>
                          <h4 className="text-sm font-semibold">Technology Stack</h4>
                          <ul className="mt-2 flex flex-wrap gap-2">
                            {technologies.map((technology) => (
                              <li key={technology} className="rounded-lg bg-blue-50 px-2.5 py-1 text-sm text-blue-800 dark:bg-slate-800 dark:text-sky-200">
                                {technology}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                      {modules ? (
                        <div>
                          <h4 className="text-sm font-semibold">Application Modules</h4>
                          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-600 marker:text-blue-600 dark:text-slate-300 dark:marker:text-sky-400">
                            {modules.map((module) => <li key={module}>{module}</li>)}
                          </ul>
                        </div>
                      ) : null}
                      {project.localDemo ? <LocalDemoLinks /> : null}
                      {details?.description ? <p>{details.description}</p> : null}
                      {details?.businessProblem ? (
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-slate-100">Business Problem</h4>
                          <p className="mt-2">{details.businessProblem}</p>
                        </div>
                      ) : null}
                      {details?.capabilities.length ? (
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-slate-100">Key Application Capabilities</h4>
                          <ul className="mt-2 list-disc space-y-1 pl-5">
                            {details.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
                          </ul>
                        </div>
                      ) : null}
                      {details?.workflow ? (
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-slate-100">Business Workflow</h4>
                          <ol className="mt-2 list-decimal space-y-1 pl-5">
                            {details.workflow.map((step) => <li key={step}>{step}</li>)}
                          </ol>
                        </div>
                      ) : null}
                      {details?.gallery ? (
                        <div
                          id={`${project.id}-walkthrough`}
                          className="@container scroll-mt-24"
                          tabIndex={project.galleryAction ? -1 : undefined}
                        >
                          <h4 className="font-semibold text-slate-900 dark:text-slate-100">Screenshots</h4>
                          <div className="mt-3 grid gap-4 @min-[320px]:grid-cols-2">
                            {details.gallery.map((screenshot) => (
                              <ProjectScreenshot
                                key={screenshot.src}
                                screenshot={screenshot}
                                sizes="(min-width: 1024px) 310px, (min-width: 640px) 45vw, 90vw"
                              />
                            ))}
                          </div>
                        </div>
                      ) : null}
                      {details?.navigationModules ? (
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-slate-100">Additional Navigation Modules</h4>
                          <p className="mt-2">These entries are visible in the application navigation. Their implementation and testing status is unverified.</p>
                          <ul className="mt-2 list-disc space-y-1 pl-5">
                            {details.navigationModules.map((module) => <li key={module}>{module}</li>)}
                          </ul>
                        </div>
                      ) : null}
                      {details?.aiContribution ? (
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-slate-100">AI-Assisted Development</h4>
                          <p className="mt-2">{details.aiContribution}</p>
                        </div>
                      ) : null}
                      {details?.plannedWork ? (
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-slate-100">Planned Work</h4>
                          <p className="mt-2">{details.plannedWork}</p>
                        </div>
                      ) : null}
                    </div>
                  </details>
                ) : null}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
