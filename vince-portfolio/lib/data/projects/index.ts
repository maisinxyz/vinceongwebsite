import type { Project, ProjectCategory, ProjectSlug } from "./types";
import { project as agv } from "./agv";
import { project as dawntrace } from "./dawntrace";
import { project as spice } from "./spice";
import { project as dice } from "./dice";
import { project as shapeSorting } from "./shape-sorting";
import { project as yoloxSorting } from "./yolox-sorting";
import { project as stardewEarth } from "./stardew-earth";
import { project as racerbot } from "./racerbot";
import { project as engram } from "./engram";
import { project as cyberbug } from "./cyberbug";

export type * from "./types";

/** Fixed display order: hardware first, then software, newest first within each. */
export const PROJECTS: readonly Project[] = [
  agv,
  dawntrace,
  spice,
  dice,
  shapeSorting,
  yoloxSorting,
  stardewEarth,
  racerbot,
  engram,
  cyberbug,
];

export const HARDWARE: readonly Project[] = PROJECTS.filter((p) => p.category === "hardware");
export const SOFTWARE: readonly Project[] = PROJECTS.filter((p) => p.category === "software");

/** What the /projects lists show: everything not marked `unlisted`. */
export const LISTED: readonly Project[] = PROJECTS.filter((p) => !p.unlisted);

export const CATEGORIES: readonly ProjectCategory[] = ["hardware", "software"];

export function listedIn(category: ProjectCategory): readonly Project[] {
  return LISTED.filter((p) => p.category === category);
}

/** Route of the single-category list page. */
export function categoryHref(category: ProjectCategory): string {
  return `/projects/${category}`;
}

const BY_SLUG = new Map<ProjectSlug, Project>(PROJECTS.map((p) => [p.slug, p]));

export function getProject(slug: ProjectSlug): Project {
  const p = BY_SLUG.get(slug);
  if (!p) throw new Error(`Unknown project slug: ${slug}`);
  return p;
}

/** "NASA Space Apps Challenge Finalist" for an award project, else null. */
export function awardHeading(p: Project): string | null {
  return p.award ? `${p.award.event} ${p.award.result}` : null;
}

/** Detail route for a project, or null while it has no detail page. */
export function projectHref(slug: ProjectSlug): string | null {
  return getProject(slug).detail ? `/projects/${slug}` : null;
}

/** Slugs with a detail page, in display order (ProjectShell prev/next). */
export const DETAIL_SLUGS: readonly ProjectSlug[] = PROJECTS.filter((p) => p.detail).map((p) => p.slug);
