"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { sectors } from "@/data/sectors";
import type { Person } from "@/data/team";
import { Chip } from "../ui/Chip";
import { TeamGrid } from "./TeamGrid";

/** Team grid filtered by sector via ?sector=…. */
export function TeamExplorer({ people }: { people: Person[] }) {
  const pathname = usePathname();
  const sector = useSearchParams().get("sector");
  const options = sectors.filter((s) => people.some((p) => p.sectors.includes(s.slug)));
  const shown = sector ? people.filter((p) => p.sectors.includes(sector)) : people;

  return (
    <>
      {options.length > 1 && (
        <div role="group" aria-label="Filter by sector" className="flex flex-wrap gap-2">
          <Chip href={pathname} active={!sector} scroll={false}>
            Everyone
          </Chip>
          {options.map((s) => (
            <Chip key={s.slug} href={`${pathname}?sector=${s.slug}`} active={sector === s.slug} scroll={false}>
              {s.name}
            </Chip>
          ))}
        </div>
      )}
      <TeamGrid people={shown} withBio className="mt-10" />
    </>
  );
}
