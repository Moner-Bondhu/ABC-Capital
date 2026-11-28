import Image from "next/image";
import { getSector } from "@/data/sectors";
import type { Person } from "@/data/team";
import { cn } from "@/lib/cn";

/** Portrait grid. With `withBio`, each person's bio opens inline (no modal, no JS). */
export function TeamGrid({ people, withBio = false, className }: { people: Person[]; withBio?: boolean; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4", className)}>
      {people.map((p) => (
        <li key={p.slug} id={p.slug} className="scroll-mt-24">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface-2">
            {p.photo ? (
              <Image src={p.photo} alt={`Portrait of ${p.name}`} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            ) : (
              <span aria-hidden className="absolute inset-0 flex items-center justify-center font-display text-6xl font-light text-steel">
                {p.name
                  .split(" ")
                  .map((w) => w[0])
                  .slice(0, 2)
                  .join("")}
              </span>
            )}
          </div>
          <p className="mt-4 text-lg font-medium">{p.name}</p>
          <p className="text-sm text-muted">{p.role}</p>
          {p.sectors.length > 0 && <p className="meta mt-2">{p.sectors.map((s) => getSector(s)?.name ?? s).join(" · ")}</p>}
          {withBio && (
            <details className="group mt-3">
              <summary className="cursor-pointer list-none text-sm font-medium text-signal [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">Read bio +</span>
                <span className="hidden group-open:inline">Close −</span>
              </summary>
              <p className="mt-2 text-sm text-muted">{p.bio}</p>
              {p.links.length > 0 && (
                <p className="mt-2 flex gap-4 text-sm">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="underline">
                      {l.label}
                    </a>
                  ))}
                </p>
              )}
            </details>
          )}
        </li>
      ))}
    </ul>
  );
}
