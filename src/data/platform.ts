// "How we help": what the firm does for companies beyond the check.
// DRAFT: every item is dev-only until a partner confirms the firm really
// offers it. Then delete `draft: true`. Add a `stat` only if it is a real,
// current number (e.g. "120 intros last year").

export type PlatformItem = {
  slug: string;
  title: string;
  body: string;
  stat?: string;
  draft?: boolean;
};

export const platform: PlatformItem[] = [
  {
    slug: "hiring",
    title: "Hiring",
    body: "Help writing the first few senior job specs, introductions to candidates we've worked with before, and a second opinion on offers.",
    draft: true,
  },
  {
    slug: "customers",
    title: "First customers",
    body: "Introductions to buyers in our sectors: clinic operators, plant managers, security leads, general contractors. We make them only when we think the fit is real.",
    draft: true,
  },
  {
    slug: "second-market",
    title: "A second market",
    body: "Our people in New York, London, Singapore and Dubai help with the practical parts of selling abroad, from entity setup to the first local hire.",
    draft: true,
  },
  {
    slug: "regulation",
    title: "Regulation and procurement",
    body: "Health, food, defense and construction all have buyers with rules. We help founders find the people who understand them before it slows a deal.",
    draft: true,
  },
];
