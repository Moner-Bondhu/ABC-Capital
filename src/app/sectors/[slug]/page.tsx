import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA } from "@/components/home/CTA";
import { InsightCard } from "@/components/insights/InsightCard";
import { LazySectorScene } from "@/components/three/lazy";
import { Arrow, Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { insights } from "@/data/insights";
import { getSector, sectors } from "@/data/sectors";

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/sectors/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) return {};
  return { title: sector.name, description: sector.short };
}

export default async function SectorPage({ params }: PageProps<"/sectors/[slug]">) {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) notFound();

  const index = sectors.indexOf(sector);
  const prev = sectors[(index - 1 + sectors.length) % sectors.length];
  const next = sectors[(index + 1) % sectors.length];
  const related = insights.filter((i) => i.sector === sector.slug);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10" />
        <div className="mx-auto grid min-h-[100svh] max-w-7xl items-center gap-8 px-6 pt-32 pb-16 lg:grid-cols-2 lg:px-10 lg:pt-24">
          <Reveal>
            <Link href="/sectors" className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white">
              <Arrow className="rotate-180" /> All sectors
            </Link>
            <div className="mt-10">
              <Eyebrow dark>Sector {String(index + 1).padStart(2, "0")} / {String(sectors.length).padStart(2, "0")}</Eyebrow>
            </div>
            <h1 className="mt-6 text-[clamp(2.75rem,6.5vw,6rem)] leading-[0.95] font-semibold tracking-[-0.045em]">{sector.name}</h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-mist">{sector.summary}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/contact#pitch">Pitch us in {sector.name}</Button>
            </div>
          </Reveal>
          <div className="relative h-[24rem] sm:h-[32rem] lg:h-[40rem]">
            <LazySectorScene scene={sector.scene} tint={sector.tint} />
          </div>
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Why now"
            title={<>The case for <span className="font-serif font-normal italic text-accent">{sector.name.toLowerCase()}</span></>}
          />
          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-slate-ink/10 bg-slate-ink/10 md:grid-cols-3">
            {sector.whyNow.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.1} className="bg-paper p-8 md:p-10">
                <span className="font-serif text-2xl italic text-accent">0{i + 1}</span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{w.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-ink/70">{w.body}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-24 grid gap-12 lg:grid-cols-[1fr_2fr]">
            <Reveal>
              <Eyebrow>Focus areas</Eyebrow>
              <p className="mt-6 max-w-sm text-slate-ink/65">The themes our team is actively exploring and backing.</p>
            </Reveal>
            <ul className="grid gap-3 sm:grid-cols-2">
              {sector.focus.map((f, i) => (
                <Reveal key={f} delay={(i % 2) * 0.06}>
                  <li className="flex items-center gap-4 rounded-xl border border-slate-ink/10 bg-white/60 px-6 py-5 text-lg font-medium">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    {f}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          {sector.companies.length > 0 && (
            <div className="mt-24">
              <Eyebrow>Portfolio</Eyebrow>
              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {sector.companies.map((c) => (
                  <div key={c.name} className="rounded-2xl border border-slate-ink/10 bg-white/60 p-8">
                    <p className="text-xs uppercase tracking-[0.18em] text-accent">{c.stage}</p>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight">{c.name}</h3>
                    <p className="mt-2 text-slate-ink/65">{c.blurb}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-paper-2 py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Eyebrow>Related insights</Eyebrow>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((i) => (
                <InsightCard key={i.slug} insight={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <nav aria-label="Other sectors" className="bg-paper">
        <div className="mx-auto grid max-w-7xl grid-cols-2 border-t border-slate-ink/10 px-6 lg:px-10">
          <Link href={`/sectors/${prev.slug}`} className="group border-r border-slate-ink/10 py-12 pr-6">
            <span className="text-xs uppercase tracking-[0.18em] text-slate-ink/50">Previous</span>
            <span className="mt-3 flex items-center gap-3 text-xl font-semibold tracking-tight md:text-3xl">
              <Arrow className="rotate-180 transition-transform group-hover:-translate-x-1" /> {prev.name}
            </span>
          </Link>
          <Link href={`/sectors/${next.slug}`} className="group py-12 pl-6 text-right">
            <span className="text-xs uppercase tracking-[0.18em] text-slate-ink/50">Next</span>
            <span className="mt-3 flex items-center justify-end gap-3 text-xl font-semibold tracking-tight md:text-3xl">
              {next.name} <Arrow className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </nav>

      <CTA />
    </>
  );
}
