// Portfolio companies. Empty until the real list is supplied.
// While this list is empty, the Portfolio page, the nav link and the home section stay hidden.
//
// Example entry:
// {
//   name: "Acme Health",
//   url: "https://acme.health",
//   logo: "/portfolio/acme.svg", // full-color logo (optional), in /public/portfolio
//   logoMono: "/portfolio/acme-mono.svg", // one-color logo for the home logo strip (optional)
//   image: "/portfolio/acme.jpg", // square photo for the tiles (optional)
//   featured: true, // show on the home page
//   sector: "health-tech",
//   stage: "Seed",
//   yearInvested: 2023,
//   oneLiner: "Prior-authorization software for orthopedic clinics.",
//   founders: ["Ana Ruiz", "Tom Ng"],
//   status: "active",
// }

export type Company = {
  name: string;
  url: string;
  logo?: string;
  logoMono?: string;
  image?: string;
  featured?: boolean;
  sector: string;
  stage: string;
  yearInvested: number;
  oneLiner: string;
  founders?: string[];
  status: "active" | "acquired" | "public";
};

export const portfolio: Company[] = [];
