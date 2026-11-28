// What we invest in.
// DRAFT: every sector's copy below is a first draft and needs to be confirmed
// with the partner who leads it. It only cites public facts (regulations,
// programs), so check those are still current before launch.

export type Sector = {
  slug: string;
  name: string;
  /** One sentence for lists and meta descriptions. */
  short: string;
  /** The opening paragraph of the sector page. */
  summary: string;
  /** Things that changed recently and make this a good time. Any number of items. */
  whyNow: { title: string; body: string }[];
  focus: string[];
  /** What we pass on. Being specific here saves founders a pitch. */
  notInterestedIn: string[];
};

export const sectors: Sector[] = [
  {
    slug: "health-tech",
    name: "Health Tech",
    short:
      "Software for the parts of healthcare that still run on fax machines and phone queues, such as prior authorization, referrals and billing.",
    summary:
      "We mostly invest in workflow software sold to provider groups and payers. We like companies that can show time saved inside one department within a quarter. We are skeptical of products that need a hospital-wide rollout before they prove anything.",
    whyNow: [
      {
        title: "Payers have to accept electronic prior authorization",
        body: "The CMS interoperability rule finalized in 2024 requires most payers to support prior-authorization APIs by 2027. Startups were locked out of that process for a decade, and now they have a way in.",
      },
      {
        title: "Language models can handle the paperwork",
        body: "They are not ready to diagnose anyone. They can read a forty-page chart and fill in a payer's form, and that is where much of a clinic's staff time goes.",
      },
    ],
    focus: [
      "Prior authorization and utilization review",
      "Revenue cycle for specialty practices",
      "Referral and intake management",
      "Clinical documentation",
    ],
    notInterestedIn: ["Consumer wellness apps", "Companies whose main asset is a benchmark score"],
  },
  {
    slug: "food-safety-engineering",
    name: "Food Safety & Engineering",
    short: "Tools for food manufacturers and distributors, covering traceability, sanitation, cold chain and inspection.",
    summary:
      "We care about the plant floor and the truck more than the consumer. Recalls are still traced with spreadsheets and phone calls, and many mid-sized processors log sanitation on paper. We back teams that sell to plant managers and QA leads and can get installed without waiting for a capital budget cycle.",
    whyNow: [
      {
        title: "The FDA traceability rule",
        body: "FSMA Section 204 requires lot-level records for foods on the FDA's high-risk list. The compliance date has moved, but large grocers are already asking their suppliers for the data.",
      },
    ],
    focus: [
      "Lot-level traceability",
      "Sanitation and environmental monitoring",
      "Cold chain sensing",
      "Automated inspection on the line",
    ],
    notInterestedIn: ["Restaurant software", "Consumer food brands", "Alternative protein production"],
  },
  {
    slug: "life-care",
    name: "Life Care",
    short: "Products for people looking after aging parents, and for older adults themselves.",
    summary:
      "Most care for older adults is done by family members, often while they hold down a job. We look for companies that make that work lighter, whether that means coordinating home care, managing medications or getting through the paperwork for benefits. We want products older people choose to use, not ones installed on them.",
    whyNow: [
      {
        title: "Public money is moving into the home",
        body: "Home and community-based services now take a larger share of Medicaid long-term care spending than nursing homes, and Medicare Advantage plans keep adding in-home benefits. Someone has to coordinate all of it, and today that is usually a daughter with a spreadsheet.",
      },
    ],
    focus: [
      "Home care agency software",
      "Family caregiver coordination",
      "Medication management",
      "Benefits navigation",
    ],
    notInterestedIn: ["Monitoring hardware that works like surveillance", "Senior-living real estate"],
  },
  {
    slug: "cyber-security",
    name: "Cyber Security",
    short: "Security for identities that aren't people: service accounts, API keys and AI agents.",
    summary:
      "Most companies now have far more machine identities than employees, and few can say what each one is allowed to touch. We invest in identity, secrets management and audit tooling for that problem. We especially like products engineers adopt on their own before a CISO buys them.",
    whyNow: [
      {
        title: "AI agents are getting production access",
        body: "Teams are letting agents read inboxes, open tickets and change infrastructure. Existing identity tools were designed for people logging in through SSO, and they cover this badly.",
      },
      {
        title: "Engineers will now adopt security tools directly",
        body: "Developer-first products have shown that engineers will install a CLI or a GitHub app without a procurement process, which shortens the path to a first contract.",
      },
    ],
    focus: [
      "Non-human identity and secrets",
      "Authorization for AI agents",
      "Developer-first security tooling",
      "Audit and evidence collection",
    ],
    notInterestedIn: ["Another SIEM or endpoint agent", "Consumer VPNs"],
  },
  {
    slug: "defense-tech",
    name: "Defense Tech",
    short: "Software and autonomy for defense and public-safety buyers in the US, the UK and allied countries.",
    summary:
      "We back teams that can sell to defense ministries without waiting a decade for a program of record. That usually means software, or hardware cheap enough to build in volume. We expect founders to understand procurement as well as engineering.",
    whyNow: [
      {
        title: "Procurement has faster routes",
        body: "The Defense Innovation Unit in the US and new rapid-acquisition routes in the UK and NATO let startups reach production contracts years sooner than the traditional process.",
      },
      {
        title: "Ministries are buying small systems in quantity",
        body: "Recent conflicts showed how much inexpensive drones and sensors matter. Orders are now large enough and frequent enough to support a startup.",
      },
    ],
    focus: ["Autonomy software", "Low-cost sensing", "Logistics and maintenance", "Secure communications"],
    notInterestedIn: ["Offensive cyber", "Weapons targeting", "Teams with no plan for export controls"],
  },
  {
    slug: "construction-real-estate-tech",
    name: "Construction & Real Estate Tech",
    short: "Software and robotics for contractors, subcontractors and building owners.",
    summary:
      "We would rather sell to the subcontractor than the general contractor. Electrical and mechanical trades carry most of the labor risk and have the least software. On the ownership side, we look for tools that cut operating costs in existing buildings, and we pass on new listings marketplaces.",
    whyNow: [
      {
        title: "Contractors can't hire enough skilled trades",
        body: "Contractors keep naming the shortage of skilled workers as their biggest constraint. A tool that lets a smaller crew finish the same job is an easy sale.",
      },
      {
        title: "Cities now fine inefficient buildings",
        body: "New York's Local Law 97 fines owners whose buildings exceed emissions limits, and other cities are following. Energy data has become a budget line for owners.",
      },
    ],
    focus: [
      "Software for specialty trades",
      "Estimating and preconstruction",
      "Site robotics and layout",
      "Energy and compliance for existing buildings",
    ],
    notInterestedIn: ["Residential listings and brokerage", "Business models that need home prices to keep rising"],
  },
  {
    slug: "global-expansion",
    name: "Global Expansion",
    short: "Companies that sell across borders early, and the infrastructure they use to do it.",
    summary:
      "This is less a sector than a way of building. We invest in cross-border infrastructure such as payroll, payments, tax and compliance. We also use our four offices to help companies in every other sector open their second market. A Singapore company that wants US hospital customers is the kind of case we know well.",
    whyNow: [
      {
        title: "Most of the paperwork now has an API",
        body: "Employer-of-record services, global payments and tax engines have turned much of entering a new country into software. The hard part left is finding local customers, and an office on the ground helps with that.",
      },
    ],
    focus: [
      "Cross-border payroll and employment",
      "Payments and FX for businesses",
      "Tax and regulatory compliance",
      "Go-to-market in a second country",
    ],
    notInterestedIn: ["Remittance apps", "Crypto exchanges"],
  },
];

export function getSector(slug: string) {
  return sectors.find((s) => s.slug === slug);
}
