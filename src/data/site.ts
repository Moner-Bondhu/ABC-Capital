// Firm-level content. Anything set to `null` or left empty is not rendered,
// so the site never shows an invented number. Fill these in with real values.

export const site = {
  name: "ABC Capital",
  url: "https://abc.capital",
  email: "hello@abc.capital",
  pitchEmail: "pitch@abc.capital",
  description:
    "ABC Capital is a venture firm in New York, London, Singapore and Dubai. We invest early in companies working on health, food, care, security and the built world.",
  // TODO: confirm addresses.
  offices: [
    { city: "New York", address: "250 Park Avenue South, 9th Floor" },
    { city: "London", address: "18 Hanover Square" },
    { city: "Singapore", address: "8 Marina View, Asia Square" },
    { city: "Dubai", address: "Gate Village 3, DIFC" },
  ],
  // Only entries with a real profile URL are shown.
  socials: [
    { label: "LinkedIn", href: null },
    { label: "X", href: null },
    { label: "Substack", href: null },
  ] as { label: string; href: string | null }[],
  /**
   * How long founders should expect to wait for a reply, e.g. "two weeks".
   * Leave null until the team has agreed to it: nothing is promised until then.
   */
  replyTime: null as string | null,
};

/** Fund facts. Each one is shown only when it is not null. */
export const fund: {
  fundName: string | null; // e.g. "Fund II"
  aum: string | null; // e.g. "$240M"
  checkSize: string | null; // e.g. "$500K to $3M"
  firstCheckStages: string | null; // e.g. "pre-seed and seed"
  investments: number | null;
  founded: number | null;
} = {
  fundName: null,
  aum: null,
  checkSize: null,
  firstCheckStages: null,
  investments: null,
  founded: null,
};

export const stages = ["Pre-seed", "Seed", "Series A", "Series B", "Later"] as const;
