// All placeholder firm content lives here — swap with real values when ready.

export const site = {
  name: "ABC Capital",
  shortName: "ABC",
  tagline: "Backing the builders of what's next.",
  description:
    "ABC Capital is a venture capital firm partnering with founders from seed to growth across health, security, food, life care, defense, the built world and global expansion.",
  url: "https://abc.capital",
  email: "hello@abc.capital",
  pitchEmail: "pitch@abc.capital",
  offices: [
    { city: "New York", address: "250 Park Avenue South, 9th Floor", region: "Americas" },
    { city: "London", address: "18 Hanover Square, Mayfair", region: "EMEA" },
    { city: "Singapore", address: "8 Marina View, Asia Square", region: "APAC" },
    { city: "Dubai", address: "Gate Village 3, DIFC", region: "Middle East" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "X", href: "https://x.com" },
    { label: "Substack", href: "https://substack.com" },
  ],
};

export const nav = [
  { label: "Sectors", href: "/sectors" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: 2.4, prefix: "$", suffix: "B", decimals: 1, label: "Assets under management" },
  { value: 140, suffix: "+", decimals: 0, label: "Companies backed" },
  { value: 27, suffix: "", decimals: 0, label: "Exits & IPOs" },
  { value: 31, suffix: "", decimals: 0, label: "Countries with portfolio teams" },
];

export const stages = ["Pre-seed", "Seed", "Series A", "Series B", "Growth"] as const;

export const principles = [
  {
    title: "Conviction early",
    body: "We lead rounds, take board seats and write the first cheque when the idea is still a slide and a stubborn founder.",
  },
  {
    title: "Operators, not spectators",
    body: "Our platform team has hired, sold, shipped and scaled. We work the problem with you — go-to-market, hiring, regulatory, capital.",
  },
  {
    title: "Global from day one",
    body: "Four offices and partners in 31 countries mean your next market, customer or factory is a warm introduction away.",
  },
];

// Fictional portfolio names for the logo marquee.
export const featuredCompanies = [
  "Northwind Bio",
  "Kestrel Defense",
  "Ferro Labs",
  "Halcyon Health",
  "Atlas Build",
  "Sentinel AI",
  "Verdant Foods",
  "Lumen Care",
  "Orbital Freight",
  "Cipher Grid",
  "Meridian Homes",
  "Pulse Diagnostics",
];
