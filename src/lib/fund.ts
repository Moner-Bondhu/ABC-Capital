import { fund } from "@/data/site";

/** Fund facts that exist, as label/value pairs. Unknown (null) values are left out. */
export function fundFacts() {
  return [
    { label: fund.fundName ? `Under management, ${fund.fundName}` : "Under management", value: fund.aum },
    { label: "First check", value: fund.checkSize },
    { label: "Companies backed", value: fund.investments?.toString() ?? null },
    { label: "Investing since", value: fund.founded?.toString() ?? null },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));
}
