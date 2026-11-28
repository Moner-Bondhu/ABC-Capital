import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { sectors } from "@/data/sectors";

export const metadata: Metadata = {
  title: "Sectors",
  description: "The areas ABC Capital invests in, and what we pass on in each.",
};

export default function SectorsPage() {
  return (
    <>
      <PageHero
        title="Where we invest"
        intro="Each area has a partner who leads it. Every page says what we look for and what we usually pass on, so you can tell quickly whether we're the right call."
      />
      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        <ul className="grid gap-4 md:grid-cols-2">
          {sectors.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/sectors/${s.slug}`}
                className="group flex h-full flex-col rounded-3xl bg-surface-2 p-8 transition-colors hover:bg-navy hover:text-white md:p-10"
              >
                <h2 className="font-display text-4xl font-light">{s.name}</h2>
                <p className="mt-4 text-muted group-hover:text-white/75">{s.short}</p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {s.focus.map((f) => (
                    <li
                      key={f}
                      className="rounded-full border border-line px-3 py-1 text-xs text-muted group-hover:border-white/25 group-hover:text-white/80"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto pt-8 text-sm font-medium">
                  Read the thesis <span aria-hidden>→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
