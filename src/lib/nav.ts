import { getInsights, getPlatform, getPortfolio, getTeam } from "./content";

/** Main navigation. Sections with nothing to show are left out. */
export function getNav() {
  return [
    { label: "Portfolio", href: "/portfolio", show: getPortfolio().length > 0 },
    { label: "Sectors", href: "/sectors", show: true },
    { label: "Team", href: "/team", show: getTeam().length > 0 },
    { label: "Insights", href: "/insights", show: getInsights().length > 0 },
    { label: "Platform", href: "/platform", show: getPlatform().length > 0 },
    { label: "About", href: "/about", show: true },
  ]
    .filter((n) => n.show)
    .map(({ label, href }) => ({ label, href }));
}
