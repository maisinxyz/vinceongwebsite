import type { ExperienceId } from "@/lib/data/experience";

export type ProjectSlug =
  | "agv"
  | "dawntrace"
  | "spice"
  | "dice"
  | "racerbot"
  | "yolox-sorting"
  | "shape-sorting"
  | "engram"
  | "stardew-earth"
  | "cyberbug";
export type ProjectCategory = "hardware" | "software";
export type ProjectStatus = "COMPLETED" | "ACTIVE" | "IN PROGRESS";
export type CourseCode = "MSE 112" | "ENSC 151" | "ENSC 100" | "MSE 281" | "MSE 250" | "ENSC 120";

export interface ProjectLink {
  kind: "github" | "live" | "video" | "external";
  label: string;
  href: string;
}

export interface ProjectMedia {
  kind: "video" | "image" | "component" | "placeholder";
  src?: string;
  /** Video only: a smaller encode served to screens under 768px wide. */
  mobileSrc?: string;
  poster?: string;
  alt: string;
  /** Shown under the item in a ProjectGallery. */
  caption?: string;
  /** "portrait" items span one gallery column, "landscape" items may span two. */
  orientation?: "portrait" | "landscape";
}

/** A hackathon result. Cards and detail headers lead with it, with the project name beneath. */
export interface ProjectAward {
  /** e.g. "NASA Space Apps Challenge" */
  event: string;
  /** e.g. "Finalist", "Winner" */
  result: string;
  /** e.g. "Top 5" */
  placement?: string;
}

export interface Project {
  slug: ProjectSlug;
  title: string;
  subtitle?: string;
  category: ProjectCategory;
  status: ProjectStatus;
  year: string;
  dateRange?: string;
  course?: CourseCode;
  /** List card, one line, ≤ 90 chars. */
  summary: string;
  /** Detail page paragraphs. */
  description: string[];
  /** The list shows the first 3. */
  tags: string[];
  /** "component" only for dice (renders <DigitalDicePCB compact/>). */
  media: ProjectMedia;
  /** Extra photos and clips, rendered by ProjectGallery on the detail page. */
  gallery?: ProjectMedia[];
  /** true hides the project from the /projects lists until it has real content. */
  unlisted?: boolean;
  /** true ⇔ app/projects/<slug>/page.tsx exists (data.test.ts asserts). */
  detail: boolean;
  links: ProjectLink[];
  /** Hackathon result; when set it replaces the title as the heading. */
  award?: ProjectAward;
  relatedExperience?: ExperienceId[];
  /** Shown as a "Reconstruction — unverified" note by ProjectShell. */
  unverified?: string[];
  /** TODO(vince) items, rendered only in development. */
  todo?: string[];
}
