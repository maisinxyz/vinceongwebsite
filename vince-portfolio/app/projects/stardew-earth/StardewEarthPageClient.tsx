"use client";

import { ProjectShell } from "@/components/projects/ProjectShell";
import { ProjectHeroScreen } from "@/components/projects/ProjectMediaView";
import { getProject } from "@/lib/data/projects";

const { media } = getProject("stardew-earth");

export default function StardewEarthPageClient() {
  return <ProjectShell slug="stardew-earth" screen={<ProjectHeroScreen media={media} />} screenLabel={media.alt} screenAspect="3 / 2" />;
}
