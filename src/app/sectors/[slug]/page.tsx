import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InsightCard } from "@/components/insights/InsightCard";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { TeamGrid } from "@/components/team/TeamGrid";
import { Button, MoreLink } from "@/components/ui/Button";
import { ScenePanel } from "@/components/three/ScenePanel";
import { SectionHead } from "@/components/ui/SectionHeading";
import { getSector, sectors } from "@/data/sectors";
import { getInsights, getPortfolio, getTeam } from "@/lib/content";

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
  const next = sectors[(index + 1) % sectors.length];
  const people = getTeam().filter((p) => p.sectors.includes(sector.slug));
  const companies = getPortfolio().filter((c) => c.sector === sector.slug);
  const related = getInsights().filter((i) => i.sector === sector.slug);

  return (
    <article>
      <header className="mx-auto grid max-w-7xl items-center gap-10 px-6 pt-14 pb-16 md:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:px-10">
        <div className="min-w-0">
          <p className="meta">
            <Link href="/sectors" className="hover:text-navy">
              Sectors
            </Link>{" "}
            / {String(index + 1).padStart(2, "0")} of {String(sectors.length).padStart(2, "0")}
          </p>
          <h1 className="mt-6 font-display text-display font-light">{sector.name}</h1>
          <p className="mt-6 max-w-2xl text-xl text-muted">{sector.summary}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {sector.focus.map((f) => (
              <li key={f} className="rounded-full border border-line px-4 py-1.5 text-sm">
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/contact">Pitch us</Button>
            <Button href="#why-now" variant="secondary">
              Why now
            </Button>
          </div>
        </div>
        <ScenePanel scene={sector.slug} className="mx-auto max-w-xl lg:max-w-none" />
      </header>

      <section className="bg-surface-2">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:py-20 lg:grid-cols-[2fr_1fr] lg:px-10">
          <div>
            <h2 id="why-now" className="scroll-mt-24 font-display text-title font-light">Why now</h2>
            <div className="mt-8 space-y-8">
              {sector.whyNow.map((w) => (
                <div key={w.title} className="prose-measure border-t border-navy/15 pt-5">
                  <h3 className="text-lg font-semibold">{w.title}</h3>
                  <p className="mt-2 text-muted">{w.body}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="self-start rounded-2xl bg-white p-7">
            <h2 className="meta">What we usually pass on</h2>
            <ul className="mt-4 space-y-3">
              {sector.notInterestedIn.map((f) => (
                <li key={f} className="border-b border-line pb-3 last:border-0 last:pb-0">
                  {f}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {people.length > 0 && (
        <section aria-labelledby="people" className="mx-auto max-w-7xl px-6 pt-20 lg:px-10">
          <SectionHead id="people" title="Who leads this" />
          <TeamGrid people={people} className="mt-10" />
        </section>
      )}

      {companies.length > 0 && (
        <section aria-labelledby="companies" className="mx-auto max-w-7xl px-6 pt-20 lg:px-10">
          <SectionHead id="companies" title="Companies we've backed here" />
          <PortfolioGrid companies={companies.slice(0, 8)} className="mt-10" />
          <MoreLink href={`/portfolio?sector=${sector.slug}`} className="mt-8">
            All {sector.name} companies
          </MoreLink>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="writing" className="mx-auto max-w-7xl px-6 pt-20 lg:px-10">
          <SectionHead id="writing" title="Our writing on this" />
          <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {related.map((i) => (
              <li key={i.slug}>
                <InsightCard insight={i} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="mx-auto mt-20 max-w-7xl px-6 lg:px-10">
        <div className="grid gap-6 rounded-3xl bg-navy p-10 text-white md:grid-cols-[1fr_auto] md:items-center md:p-12">
          <div>
            <p className="font-display text-3xl font-light">Building in {sector.name}?</p>
            <Button href="/contact" variant="inverse" className="mt-6">
              Pitch us
            </Button>
          </div>
          <Link href={`/sectors/${next.slug}`} className="group md:text-right">
            <span className="meta block !text-white/60">Next sector</span>
            <span className="mt-1 block font-display text-2xl font-light group-hover:underline">{next.name} →</span>
          </Link>
        </div>
      </footer>
    </article>
  );
}
