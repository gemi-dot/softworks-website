import {
  Bot,
  ClipboardCheck,
  ClipboardList,
  CodeXml,
  Database,
  Rocket,
  ShieldCheck,
} from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const workflow = [
  {
    title: "Business Requirements and Problem Identification",
    description: "Map the current process, identify where it breaks down, and define what the users need from the change.",
    icon: ClipboardList,
  },
  {
    title: "AI-Assisted Planning using ChatGPT",
    description: "Turn requirements into phased tasks with acceptance criteria, test cases, and decisions that need review.",
    icon: Bot,
  },
  {
    title: "System Architecture and Database Design",
    description: "Define the data model, validation rules, permissions, and how records move through the system.",
    icon: Database,
  },
  {
    title: "Controlled Implementation using Codex and VS Code",
    description: "Give Codex a bounded task, review the diff in VS Code, and check how the change affects existing workflows.",
    icon: CodeXml,
  },
  {
    title: "Testing, Validation and Troubleshooting",
    description: "Exercise normal and failure paths, investigate unexpected results, and verify that records stay consistent.",
    icon: ClipboardCheck,
  },
  {
    title: "Human Review and Approval",
    description: "Review the result against the requirements and approve the next phase after checking the evidence.",
    icon: ShieldCheck,
  },
  {
    title: "Deployment and Continuous Improvement",
    description: "Release approved changes, verify the deployed behavior, and use feedback to plan follow-up work.",
    icon: Rocket,
  },
];

const caseStudies = [
  {
    project: "BIMS",
    projectId: "bims",
    title: "AI-Assisted Resident Data Management",
    problem: "Excel workbooks needed cleaning before their records could be reviewed against the official resident registry. Inconsistent entries and possible duplicates made direct import risky.",
    findings: [
      {
        title: "Import and review workflow",
        description: "The import workflow previews Excel data, standardizes fields, and stages records in controlled batches. Duplicate detection flags potential matches for review. Provisional and official registries stay separate, with role-based permissions and an approval step before activation.",
      },
      {
        title: "My decisions and responsibilities",
        description: "I define the field mappings, review rules, batch scope, and permissions. I control when imports can run, require a database backup before approved writes, check integrity after each batch, and keep match and activation decisions with authorized reviewers.",
      },
      {
        title: "AI-assisted implementation",
        description: "I use AI to help draft parsing and validation logic, surface duplicate-matching edge cases, and prepare checks for staging, permissions, and registry separation. I review the generated work before approving changes.",
      },
      {
        title: "Outcome",
        description: "The implemented workflow gives reviewers a staging area to compare proposed records and resolve candidate matches before changes reach the official registry.",
      },
    ],
  },
  {
    project: "Water Refilling Station",
    projectId: "water-refilling",
    title: "AI-Assisted Business Process Automation",
    problem: "A station needs to connect daily sales with stock, returnable containers, outstanding balances, and collections so staff can follow each transaction through to reporting.",
    findings: [
      {
        title: "Implemented operations",
        description: "The application includes customer management, sales and quick-refill transactions, inventory and restocking, container custody and movement, customer balances, collections, and daily and monthly reports.",
      },
      {
        title: "My decisions and responsibilities",
        description: "I map the station’s operating workflow and decide how sales, stock movements, container custody, and customer payments should relate. I review whether the forms and reports reflect the way staff work.",
      },
      {
        title: "AI-assisted implementation",
        description: "I use AI to help break the workflow into Django implementation tasks, draft changes and checks, and troubleshoot issues where transactions affect stock, containers, or balances.",
      },
      {
        title: "Verified outcome",
        description: "These modules are present in the application source. The portfolio demo shows the shared operations dashboard, and the public link opens the application entry page.",
      },
    ],
  },
];

const prompt = [
  { title: "Project objective", description: "Add a read-only preview for a spreadsheet import so a reviewer can inspect normalized rows and possible duplicates." },
  { title: "Implementation requirements", description: "Reuse the existing parser and permission checks. Show valid rows, validation errors, and candidate matches before any import step." },
  { title: "Data protection", description: "Use synthetic workbooks. Keep operational records and credentials out of source, logs, and screenshots. Leave operational databases untouched." },
  { title: "Testing", description: "Check valid and malformed rows, possible duplicates, unauthorized access, and that preview leaves the registry unchanged." },
  { title: "Deliverables", description: "Provide the local change, files modified, test results, and any issues that still need a decision." },
  { title: "Human approval", description: "Stop after the preview phase. Wait for my approval before enabling writes, processing an operational batch, or deploying." },
];

export function DevelopmentWorkflowSection() {
  return (
    <section id="workflow" className="section-divider scroll-mt-20 py-12 sm:py-16">
      <Container>
        <SectionHeading
          title="Human-Directed. AI-Assisted."
          description="I combine traditional programming experience, business systems knowledge and modern AI tools to develop practical software solutions. My approach emphasizes structured planning, controlled implementation, data integrity, testing and human oversight."
        />

        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map(({ title, description, icon: Icon }, index) => (
            <li key={title} className="portfolio-card">
              <div className="flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-sky-300">
                <Icon aria-hidden="true" className="size-5" />
                <span>Step {index + 1}</span>
              </div>
              <h3 className="mt-3 font-semibold leading-snug">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
            </li>
          ))}
        </ol>

        <section className="mt-12" aria-labelledby="workflow-case-studies">
          <h3 id="workflow-case-studies" className="text-xl font-semibold sm:text-2xl">Project Case Studies</h3>
          <div className="mt-4 grid items-start gap-4 md:grid-cols-2">
            {caseStudies.map(({ project, projectId, title, problem, findings }) => (
              <article key={projectId} className="portfolio-card">
                <p className="text-sm font-semibold text-blue-700 dark:text-sky-300">{project}</p>
                <h4 className="mt-2 text-lg font-semibold">{title}</h4>
                <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">{problem}</p>
                <details className="mt-4">
                  <summary className="button-secondary w-fit cursor-pointer list-none">Read {project} Case Study</summary>
                  <dl className="mt-4 space-y-4 text-sm leading-relaxed">
                    {findings.map((item) => (
                      <div key={item.title}>
                        <dt className="font-semibold">{item.title}</dt>
                        <dd className="mt-1 text-slate-600 dark:text-slate-300">{item.description}</dd>
                      </div>
                    ))}
                  </dl>
                  <a href={`#${projectId}`} className="button-secondary mt-4">View {project} Project</a>
                </details>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12" aria-labelledby="workflow-prompt">
          <h3 id="workflow-prompt" className="text-xl font-semibold sm:text-2xl">Prompt Engineering and Human Oversight</h3>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-600 dark:text-slate-300">
            I give each phase a defined scope and review its output before authorizing the next one. Separating preview,
            data changes, and deployment limits the impact of misunderstandings and lets me verify each step independently.
          </p>
          <div className="portfolio-card mt-4">
            <h4 className="font-semibold">Sanitized Example Prompt</h4>
            <dl className="mt-4 grid gap-4 text-sm leading-relaxed sm:grid-cols-2">
              {prompt.map(({ title, description }) => (
                <div key={title} className="border-l-2 border-blue-200 pl-3 dark:border-sky-700">
                  <dt className="font-semibold">{title}</dt>
                  <dd className="mt-1 text-slate-600 dark:text-slate-300">{description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </Container>
    </section>
  );
}
