export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type ProjectCategory =
  | "government-community"
  | "business-management"
  | "education-healthcare"
  | "sports-events"
  | "corporate-websites";

export type ProjectClassification = "functional" | "prototype" | "in-development";

type ProjectDemo =
  | { kind: "online"; url: string; label: string }
  | { kind: "contact"; description: string; label: string }
  | { kind: "walkthrough"; description: string }
  | { kind: "case-study" }
  | { kind: "archive" };

type ProjectDetails = {
  id: string;
  name: string;
  category: ProjectCategory;
  categoryDetail?: string;
  classification: ProjectClassification;
  description: string;
  statusLabel?: string;
  verificationSummary?: string;
  galleryAction?: boolean;
  caseStudyHref?: string;
  screenshot?: ProjectImage;
  repositoryUrl?: string;
  // Set only after the public YouTube video has been approved.
  youtubeUrl?: string;
  localDemo?: boolean;
  details?: {
    description?: string;
    businessProblem?: string;
    capabilities: string[];
    workflow?: string[];
    gallery?: ProjectImage[];
    navigationModules?: string[];
    aiContribution?: string;
    plannedWork?: string;
  };
  technologies?: string[];
  modules?: string[];
};

export type Project = ProjectDetails & (
  | { demo?: Exclude<ProjectDemo, { kind: "archive" }> }
  | { demo: Extract<ProjectDemo, { kind: "archive" }>; screenshot: ProjectImage }
);
