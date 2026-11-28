import type { Company } from "@/data/portfolio";
import { getSector } from "@/data/sectors";
import { cn } from "@/lib/cn";
import { MediaTile } from "../ui/MediaTile";

const statusLabel: Record<Company["status"], string | null> = { active: null, acquired: "Acquired", public: "Public" };

export function companyCaption(c: Company) {
  return [getSector(c.sector)?.name, c.stage, statusLabel[c.status]].filter(Boolean).join(" · ");
}

export function PortfolioGrid({ companies, className }: { companies: Company[]; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4", className)}>
      {companies.map((c) => (
        <li key={c.name}>
          <MediaTile href={c.url} external image={c.image} title={c.name} caption={companyCaption(c)} />
        </li>
      ))}
    </ul>
  );
}
