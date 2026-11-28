import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/home/CTA";
import { PageHero } from "@/components/layout/PageHero";
import { Arrow } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectorIcon } from "@/components/ui/SectorIcon";
import { sectors } from "@/data/sectors";

export const metadata: Metadata = {
  title: "Sectors",
  description: "The seven sectors where ABC Capital invests, from seed to growth.",
};

export default function SectorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Sectors"
        title={<>Where we go <span className="font-serif font-normal italic text-gradient">deep.</span></>}
        intro="Seven focus areas, each with a dedicated team and a published thesis. We'd rather know a market better than anyone than know every market a little."
      />
      <section className="bg-paper py-16 md:py-24">
        <ol className="mx-auto max-w-7xl px-6 lg:px-10">
          {sectors.map((s, i) => (
            <li key={s.slug}>
              <Reveal>
                <Link
                  href={`/sectors/${s.slug}`}
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-6 border-b border-slate-ink/10 py-10 transition-colors md:grid-cols-[5rem_1fr_1fr_auto] md:gap-10 md:py-12"
                >
                  <span className="font-serif text-xl italic text-slate-ink/40 transition-colors group-hover:text-accent md:text-2xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="flex items-center gap-5 text-3xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-5xl">
                    <SectorIcon scene={s.scene} className="hidden h-10 w-10 shrink-0 text-accent md:block" />
                    {s.name}
                  </h2>
                  <p className="col-span-3 col-start-2 max-w-md text-slate-ink/65 md:col-span-1 md:col-start-auto">{s.short}</p>
                  <span className="row-start-1 col-start-3 flex h-12 w-12 items-center justify-center rounded-full border border-slate-ink/15 transition group-hover:border-accent group-hover:bg-accent group-hover:text-white md:col-start-4">
                    <Arrow />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
      <CTA />
    </>
  );
}
