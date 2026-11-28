"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { insightTypes, type Insight } from "@/data/insights";
import { Chip } from "../ui/Chip";
import { InsightCard, sectorLabel } from "./InsightCard";

function hrefWith(pathname: string, params: URLSearchParams, key: string, value: string | null) {
  const next = new URLSearchParams(params);
  if (value) next.set(key, value);
  else next.delete(key);
  const q = next.toString();
  return q ? `${pathname}?${q}` : pathname;
}

/** Insights hub: type tabs and topic chips, both kept in the URL (?type=…&sector=…). */
export function InsightsExplorer({ insights }: { insights: Insight[] }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const type = params.get("type");
  const sector = params.get("sector");

  const types = insightTypes.filter((t) => insights.some((i) => i.type === t.id));
  const topics = Array.from(new Set(insights.map((i) => i.sector)));
  const shown = insights.filter((i) => (!type || i.type === type) && (!sector || i.sector === sector));
  const [featured, ...rest] = shown;
  const filtered = Boolean(type || sector);

  return (
    <>
      <div className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Insight types" className="flex flex-wrap gap-x-6 gap-y-2">
          {[{ id: null, label: "All" }, ...types].map((t) => {
            const active = type === t.id || (!type && t.id === null);
            return (
              <Link
                key={t.label}
                href={hrefWith(pathname, params, "type", t.id)}
                scroll={false}
                aria-current={active ? "page" : undefined}
                className={active ? "font-display text-2xl text-navy" : "font-display text-2xl text-steel hover:text-navy"}
              >
                {t.label}
              </Link>
            );
          })}
        </nav>
        {topics.length > 1 && (
          <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
            <Chip href={hrefWith(pathname, params, "sector", null)} active={!sector} scroll={false}>
              All topics
            </Chip>
            {topics.map((s) => (
              <Chip key={s} href={hrefWith(pathname, params, "sector", s)} active={sector === s} scroll={false}>
                {sectorLabel(s)}
              </Chip>
            ))}
          </div>
        )}
      </div>

      {shown.length === 0 && <p className="mt-10 text-muted">Nothing here yet.</p>}

      {featured && !filtered && (
        <div className="mt-10">
          <InsightCard insight={featured} large />
        </div>
      )}

      <ul className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {(filtered ? shown : rest).map((i) => (
          <li key={i.slug}>
            <InsightCard insight={i} />
          </li>
        ))}
      </ul>
    </>
  );
}
