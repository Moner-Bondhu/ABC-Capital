// DEV-ONLY sample content, so the layout can be judged before real content exists.
// It is used only by `npm run dev`, and only while the real list is empty
// (see src/lib/content.ts). Every name starts with "Sample", and the images
// are generated patterns. None of this is ever built into production.

import type { Company } from "./portfolio";
import type { Person } from "./team";

const palette = ["#161F3C", "#2F4BFF", "#5E779D", "#11172D", "#3A4F7A", "#8FA3FF"];

/** A deterministic abstract SVG pattern, returned as a data URL. */
export function samplePattern(seed: number, w = 800, h = 800) {
  const c = (i: number) => palette[(seed + i) % palette.length];
  const r = (n: number) => ((seed * 9301 + n * 49297) % 233280) / 233280;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">
<rect width="${w}" height="${h}" fill="${c(0)}"/>
<circle cx="${Math.round(r(1) * w)}" cy="${Math.round(r(2) * h)}" r="${Math.round(w * (0.35 + r(3) * 0.3))}" fill="${c(1)}" opacity="0.85"/>
<circle cx="${Math.round(r(4) * w)}" cy="${Math.round(r(5) * h)}" r="${Math.round(w * (0.15 + r(6) * 0.2))}" fill="${c(2)}" opacity="0.9"/>
<rect x="0" y="${Math.round(h * 0.72)}" width="${w}" height="${Math.round(h * 0.28)}" fill="${c(3)}" opacity="0.35"/>
</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const sectorsCycle = [
  "health-tech",
  "food-safety-engineering",
  "life-care",
  "cyber-security",
  "defense-tech",
  "construction-real-estate-tech",
  "global-expansion",
];
const stagesCycle = ["Pre-seed", "Seed", "Seed", "Series A"];

export const samplePortfolio: Company[] = Array.from({ length: 12 }, (_, i) => ({
  name: `Sample Co ${i + 1}`,
  url: "https://example.com",
  sector: sectorsCycle[i % sectorsCycle.length],
  stage: stagesCycle[i % stagesCycle.length],
  yearInvested: 2020 + (i % 6),
  oneLiner: "One line on what the company does and who buys it.",
  image: samplePattern(i + 1),
  featured: i < 8,
  status: "active",
}));

export const sampleTeam: Person[] = Array.from({ length: 8 }, (_, i) => ({
  slug: `sample-person-${i + 1}`,
  name: `Sample Person ${i + 1}`,
  role: i < 4 ? "Partner" : i < 6 ? "Principal" : "Platform",
  sectors: [sectorsCycle[i % sectorsCycle.length]],
  photo: samplePattern(i + 20, 600, 750),
  bio: "Two or three sentences: what they did before joining, which companies they work with, and what they look for.",
  links: [],
}));
