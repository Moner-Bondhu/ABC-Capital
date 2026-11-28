"use client";

import { usePathname, useSearchParams } from "next/navigation";
import type { Company } from "@/data/portfolio";
import { sectors } from "@/data/sectors";
import { Chip } from "../ui/Chip";
import { PortfolioGrid } from "./PortfolioGrid";

function hrefWith(pathname: string, params: URLSearchParams, key: string, value: string | null) {
  const next = new URLSearchParams(params);
  if (value) next.set(key, value);
  else next.delete(key);
  const q = next.toString();
  return q ? `${pathname}?${q}` : pathname;
}

/** Portfolio grid with sector and stage filters kept in the URL (?sector=…&stage=…). */
export function PortfolioExplorer({ companies }: { companies: Company[] }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const sector = params.get("sector");
  const stage = params.get("stage");

  const sectorOptions = sectors.filter((s) => companies.some((c) => c.sector === s.slug));
  const stageOptions = Array.from(new Set(companies.map((c) => c.stage)));
  const shown = companies.filter((c) => (!sector || c.sector === sector) && (!stage || c.stage === stage));

  return (
    <>
      <div className="space-y-3">
        <div role="group" aria-label="Filter by sector" className="flex flex-wrap gap-2">
          <Chip href={hrefWith(pathname, params, "sector", null)} active={!sector} scroll={false}>
            All sectors
          </Chip>
          {sectorOptions.map((s) => (
            <Chip key={s.slug} href={hrefWith(pathname, params, "sector", s.slug)} active={sector === s.slug} scroll={false}>
              {s.name}
            </Chip>
          ))}
        </div>
        {stageOptions.length > 1 && (
          <div role="group" aria-label="Filter by stage" className="flex flex-wrap gap-2">
            <Chip href={hrefWith(pathname, params, "stage", null)} active={!stage} scroll={false}>
              All stages
            </Chip>
            {stageOptions.map((s) => (
              <Chip key={s} href={hrefWith(pathname, params, "stage", s)} active={stage === s} scroll={false}>
                {s}
              </Chip>
            ))}
          </div>
        )}
      </div>
      <p className="meta mt-8" aria-live="polite">
        {shown.length} {shown.length === 1 ? "company" : "companies"}
      </p>
      {shown.length > 0 ? (
        <PortfolioGrid companies={shown} className="mt-4" />
      ) : (
        <p className="mt-4 text-muted">No companies match those filters.</p>
      )}
    </>
  );
}
