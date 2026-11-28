import { insights } from "@/data/insights";
import { platform } from "@/data/platform";
import { portfolio } from "@/data/portfolio";
import { samplePortfolio, sampleTeam } from "@/data/samples";
import { team } from "@/data/team";

// Pages read content through these getters. In production they return only
// real, published content. In `next dev` they fall back to the labeled samples
// in data/samples.ts while a real list is still empty, and include drafts.

const isDev = process.env.NODE_ENV !== "production";

export function getPortfolio() {
  return portfolio.length || !isDev ? portfolio : samplePortfolio;
}

export function getTeam() {
  return team.length || !isDev ? team : sampleTeam;
}

/** Insights already handle drafts and authorship in data/insights.ts. */
export function getInsights() {
  return insights;
}

export function getPlatform() {
  return platform.filter((p) => isDev || !p.draft);
}

export function getPerson(slug: string) {
  return getTeam().find((p) => p.slug === slug);
}
