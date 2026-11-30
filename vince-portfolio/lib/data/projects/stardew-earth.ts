import type { Project } from "./types";

// Seed from github.com/maisinxyz/Stardew-Earth (README), Vince (NASA Space Apps finalist, top 5) and his
// Claude Code history on the project (his role: PRD and team prompt plan, NASA data research, the Earth hero
// and farm-screen UI, submission, README, deploy to stardew.earth).
// The hero clip is the site's landing globe, recorded frame by frame from the running app: one full
// turn (the site spins at 2°/s) played 6× faster, so the 30 s clip loops seamlessly. Owner: proj-stardew.
const DIR = "/projects/stardew-earth";

export const project: Project = {
  slug: "stardew-earth",
  title: "STARDEW EARTH",
  subtitle: "Field Shift: Adapting Farms with NASA Data · Vancouver",
  category: "software",
  status: "COMPLETED",
  year: "2026",
  dateRange: "NOV 2026",
  summary: "Farm digital twin that replays NASA weather to compare ten years of crop rotations.",
  description: [
    "Stardew Earth turns a real farm into a digital twin you can explore in 3D and 2D, replays real NASA weather over it, and compares three crop rotations: the farm's current one and two alternatives, each with the evidence, risks and gaps behind it. Built for the NASA Space Apps Challenge 2026 in Vancouver, for the \"Field Shift: Adapting Farms with NASA Data\" challenge.",
    "It opens on a 3D globe. Pick a farm (UBC Farm or KPU Langley) and the view dives into it. A Future timeline runs 2026 to 2035, with soil, rain, heat and erosion changing on each field, and a what-if panel shifts rain and temperature. Forecasts are built from 34 years of NASA POWER daily weather, NASA NEX-GDDP-CMIP6 climate trends, MODIS vegetation and SoilGrids soil data.",
    "Vince led the planning and the front end. He wrote the PRD, split the build into tracks with a shared prompt plan the team worked from, and researched which NASA datasets the challenge offered and how to use them. He built the landing experience: he moved the hero off a laggy Cesium globe onto a custom three.js Earth with a starfield, added 3D farm pins that stay fixed to the globe, scroll zoom and the dive into a farm. He also reworked the farm screen so the 3D view stays clear, with panels moved into side tabs that pop out, then wrote the submission and README and deployed the site (Vercel front end, Render API).",
    "The front end is Next.js with react-three-fiber, three.js and Cesium for the globe and the 3D farm, and MapLibre for the 2D field map. A Python FastAPI service computes the forecasts.",
  ],
  tags: ["TypeScript", "Next.js", "three.js", "Cesium", "Python", "FastAPI", "NASA POWER"],
  media: {
    kind: "video",
    src: `${DIR}/earth-spin.mp4`,
    mobileSrc: `${DIR}/earth-spin-mobile.mp4`,
    poster: `${DIR}/earth-spin-poster.jpg`,
    alt: "The Stardew Earth globe spinning against a starfield, as on the site's landing screen",
    orientation: "landscape",
  },
  detail: true,
  links: [
    { kind: "live", label: "Live site", href: "https://stardew.earth" },
    { kind: "github", label: "GitHub", href: "https://github.com/maisinxyz/Stardew-Earth" },
  ],
  award: { event: "NASA Space Apps Challenge", result: "Finalist", placement: "Top 5" },
};
