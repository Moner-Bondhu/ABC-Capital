// Placeholder articles. Each `sector` is a sector slug or "firm".

export type Insight = {
  slug: string;
  title: string;
  sector: string;
  date: string; // ISO
  author: string;
  readMinutes: number;
  excerpt: string;
  body: string[];
};

export const insights: Insight[] = [
  {
    slug: "why-we-lead-at-seed",
    title: "Why we lead at seed, and what we look for in the first meeting",
    sector: "firm",
    date: "2026-11-12",
    author: "ABC Capital Partners",
    readMinutes: 6,
    excerpt: "Conviction is a muscle. Here's how we build it fast enough to write the first cheque.",
    body: [
      "Most of the companies that defined the last decade looked unreasonable at seed. The market seemed too small, the founders too early, the product too rough. Leading at that stage means forming conviction before there's consensus.",
      "In a first meeting we're trying to understand three things. Why this founder sees the problem differently. Why the timing is right now and not five years ago. And whether the first customers pull the product out of the team's hands.",
      "We'd rather be early and engaged than late and passive. When we lead, we take a board seat, put our platform team to work, and stay with the company through the hard middle chapters.",
    ],
  },
  {
    slug: "going-global-in-year-one",
    title: "Going global in year one: a playbook for borderless startups",
    sector: "global-expansion",
    date: "2026-10-28",
    author: "Global Platform Team",
    readMinutes: 8,
    excerpt: "Picking your second market is a product decision, not a sales one.",
    body: [
      "The cost of entering a new market has collapsed. Payments, payroll, compliance and cloud infrastructure now come as APIs. Yet most startups still treat expansion as something to do after Series B.",
      "The companies we see winning pick a second market early, for a product reason: a regulatory tailwind, an underserved customer segment, or a talent pool that changes their cost curve.",
      "Our offices in New York, London, Singapore and Dubai exist to make that first step a warm introduction rather than a cold start.",
    ],
  },
  {
    slug: "the-clinical-ai-stack",
    title: "The clinical AI stack is forming. Here's where value accrues",
    sector: "health-tech",
    date: "2026-10-09",
    author: "Health Tech Team",
    readMinutes: 7,
    excerpt: "Models are commoditizing. Workflow, trust and distribution are not.",
    body: [
      "Every week brings a new model that tops a medical benchmark. Benchmarks don't get products adopted in hospitals, though. Workflow fit, clinician trust and integration into systems of record do.",
      "We think durable value accrues to companies that own a high-frequency clinical workflow, earn data rights through it, and turn that data into compounding product advantages.",
      "The bar for evidence is rising, and that's good. Founders who invest early in validation and safety will find it becomes a moat.",
    ],
  },
  {
    slug: "traceability-as-a-product",
    title: "Traceability as a product, not a compliance cost",
    sector: "food-safety-engineering",
    date: "2026-09-18",
    author: "Food Systems Team",
    readMinutes: 5,
    excerpt: "The data food companies collect for regulators is the same data that cuts their waste.",
    body: [
      "Food companies often treat traceability as a box to tick. The best operators treat it as a source of operational insight: where waste happens, which suppliers deliver consistently, and how long products really last.",
      "When lot-level data flows freely across a supply chain, recalls shrink from weeks to hours and shelf life becomes something you can optimize.",
      "We're excited by founders who turn compliance spend into products buyers actually want to use.",
    ],
  },
  {
    slug: "designing-for-aging-at-home",
    title: "Designing for aging at home",
    sector: "life-care",
    date: "2026-08-30",
    author: "Life Care Team",
    readMinutes: 6,
    excerpt: "The fastest-growing customer segment is also the most underserved by product design.",
    body: [
      "Older adults want independence, and their families want peace of mind. Too many products serve the second need at the cost of the first.",
      "The products we back are designed with older adults rather than for them. They're respectful, simple and quietly helpful.",
      "Care is a team sport. The winning platforms connect family members, professional caregivers and clinicians around a shared picture of someone's wellbeing.",
    ],
  },
  {
    slug: "securing-ai-agents",
    title: "Identity for AI agents is the next security frontier",
    sector: "cyber-security",
    date: "2026-08-12",
    author: "Security Team",
    readMinutes: 7,
    excerpt: "When software acts on our behalf, who checks what it's allowed to do?",
    body: [
      "Enterprises are deploying AI agents that read email, file tickets and change production systems. Each one is a new identity with permissions, and most security stacks were never designed to govern them.",
      "We believe identity, permissions and audit for non-human actors will become a category of its own, with the same importance that single sign-on had for the cloud era.",
      "The founders who win will make security invisible to developers and legible to the board.",
    ],
  },
  {
    slug: "software-eats-the-jobsite",
    title: "Software finally reaches the jobsite",
    sector: "construction-real-estate-tech",
    date: "2026-07-24",
    author: "Built World Team",
    readMinutes: 6,
    excerpt: "Construction is one of the least digitized major industries, and that's changing.",
    body: [
      "Construction and real estate make up a large share of global GDP, yet productivity on the jobsite has barely moved in decades. That gap is the opportunity.",
      "Cheap sensors, computer vision and better mobile tools are bringing real-time data to sites that used to run on paper and phone calls.",
      "We back founders who have lived the problem, worked on a site or managed a portfolio, and who build tools crews actually want to use.",
    ],
  },
];

export function getInsight(slug: string) {
  return insights.find((i) => i.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
