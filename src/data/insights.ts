import { getPerson } from "./team";
import { showDrafts as isDev } from "@/lib/env";

// Articles.
// - `author` is a team slug from team.ts. A post with an unknown author is
//   hidden, unless `firm: true` (signed "ABC Capital").
// - `draft: true` posts show only in `next dev`, with a Draft label. They are
//   never built into production (demo builds excepted, see lib/env.ts).
//
// DRAFT: the three posts below are starting points for partners to rewrite
// in their own voice and sign. Do not publish them unsigned.

export type InsightType = "thesis" | "memo" | "news";

export const insightTypes: { id: InsightType; label: string; singular: string }[] = [
  { id: "thesis", label: "Theses", singular: "Thesis" },
  { id: "memo", label: "Memos", singular: "Memo" },
  { id: "news", label: "News", singular: "News" },
];

export type Insight = {
  slug: string;
  title: string;
  type: InsightType;
  /** Wide cover image in /public/insights (optional). */
  cover?: string;
  sector: string; // sector slug, or "firm"
  date: string; // ISO
  author?: string;
  firm?: boolean;
  draft?: boolean;
  excerpt: string;
  body: string[];
};

const all: Insight[] = [
  {
    slug: "why-we-lead-seed-rounds",
    title: "Why we lead seed rounds",
    type: "memo",
    sector: "firm",
    date: "2026-11-12",
    firm: true,
    draft: true,
    excerpt: "Leading costs us more time per company. Here is why we think it's worth it, and when we follow instead.",
    body: [
      "Following other investors into a round is the safer move at seed. Someone else has done the diligence and set the price, and you can write a smaller check. Plenty of good funds work this way, and we've done it ourselves when a founder already had a lead they trusted.",
      "Most of the time, though, we want to lead. The reason is practical. The lead investor is the one the founder calls when payroll is two weeks away and the next round hasn't closed. We want to be that call, because we're more useful when we know the numbers as well as the founder does.",
      "So in a first meeting we spend less time on the pitch and more on how the founder found the problem. The best answers we hear are usually specific and a little embarrassing: a job they hated, a process they watched fail, a customer who kept asking for something nobody sold.",
      "We also ask who has already said no and why. A founder who can describe a rejection accurately is usually one who listens to customers, and that matters more to us at seed than any market size slide.",
    ],
  },
  {
    slug: "start-with-prior-authorization",
    title: "Start with prior authorization",
    type: "thesis",
    sector: "health-tech",
    date: "2026-10-09",
    firm: true,
    draft: true,
    excerpt: "Clinical AI gets the attention. The quicker path into a hospital budget is the form that delays treatment.",
    body: [
      "A specialty practice can have several staff members whose whole job is getting insurers to approve procedures. They fill in payer portals by hand, fax supporting notes and call back to check status. When a request is denied, the patient waits and the practice often eats the cost.",
      "That makes prior authorization one of the few problems in healthcare where the buyer can measure the result in weeks: fewer staff hours per request, fewer denials, shorter time to treatment. A product that moves one of those numbers gets renewed.",
      "The usual objection is that it's a small, unglamorous market and the real value sits in clinical decision support. We think that has the order backwards. The company that handles a practice's authorizations ends up with structured data about every procedure the practice orders, which is a strong starting point for the clinical products that come next.",
      "The CMS rule requiring payer APIs by 2027 makes this easier than it was. It won't make it easy. Payers will implement the rule unevenly, and the companies that win will be the ones that keep working when a payer's API doesn't.",
    ],
  },
  {
    slug: "who-approved-that-agent",
    title: "Who approved that agent?",
    type: "thesis",
    sector: "cyber-security",
    date: "2026-08-12",
    firm: true,
    draft: true,
    excerpt: "AI agents are getting production credentials. Most companies can't say what those credentials allow.",
    body: [
      "Ask a security team how many human users they have and you'll get an answer in seconds. Ask how many service accounts, API keys and agent credentials exist and you'll get a guess, often off by an order of magnitude.",
      "This was already a problem before AI agents. Agents make it worse because they're given broad permissions to be useful, they act at machine speed, and their actions are logged under a shared service identity. When something goes wrong, the audit trail says the integration did it.",
      "Some people argue this gets solved by the identity providers companies already use, and they may be partly right. Large incumbents will add agent features. Our bet is that the hard part is the authorization model: deciding, per action, what an agent may do on whose behalf. That is new work, and it suits a company built for it.",
      "What we look for is a product an engineer can install in an afternoon and that a security lead can show to an auditor the following week.",
    ],
  },
];

function isVisible(i: Insight) {
  if (i.draft && !isDev) return false;
  return i.firm || (i.author ? Boolean(getPerson(i.author)) : false);
}

/** Posts that may be shown, newest first. */
export const insights: Insight[] = all.filter(isVisible).sort((a, b) => b.date.localeCompare(a.date));

export function getInsight(slug: string) {
  return insights.find((i) => i.slug === slug);
}

export function bylineFor(i: Insight) {
  const person = i.author ? getPerson(i.author) : undefined;
  return person ?? null;
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function readMinutes(i: Insight) {
  const words = i.body.join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 230));
}
