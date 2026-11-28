import Image from "next/image";
import { GlobeFigure } from "@/components/home/GlobeFigure";
import { InsightCard } from "@/components/insights/InsightCard";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { Button, MoreLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { SectionHead } from "@/components/ui/SectionHeading";
import { about } from "@/data/about";
import { sectors } from "@/data/sectors";
import { fund, site } from "@/data/site";
import { getInsights, getPlatform, getPortfolio } from "@/lib/content";
import { fundFacts } from "@/lib/fund";

const isDev = process.env.NODE_ENV !== "production";

export default function Home() {
  const portfolio = getPortfolio();
  const featured = portfolio.filter((c) => c.featured).slice(0, 8);
  const logos = portfolio.filter((c) => c.logoMono);
  const insights = getInsights().slice(0, 3);
  const platform = getPlatform().slice(0, 4);
  // Real fund figures (when filled in), then facts the site already states.
  const stats = [
    ...fundFacts(),
    { label: "Sectors", value: String(sectors.length) },
    { label: "Offices", value: String(site.offices.length) },
  ];
  const showStory = isDev || !about.draft;

  return (
    <>
      {/* 1. Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 pt-14 pb-16 md:pt-20 lg:grid-cols-[1.3fr_1fr] lg:px-10">
        <div>
          <h1 className="font-display text-display font-light">
            Early capital for the real economy.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted md:text-xl">
            We back founders building for hospitals, food plants, job sites and security teams, usually at their first
            institutional round.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact">Pitch us</Button>
            <Button href="/sectors" variant="secondary">
              Where we invest
            </Button>
          </div>
        </div>
        <div className="mx-auto w-full min-w-0 max-w-md lg:max-w-none">
          <GlobeFigure />
        </div>
      </section>

      {/* 2. Logo strip */}
      {logos.length > 0 && (
        <section aria-label="Portfolio companies" className="border-y border-line">
          <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-6 px-6 py-8 lg:justify-between lg:px-10">
            {logos.slice(0, 10).map((c) => (
              <li key={c.name}>
                <a href={c.url} target="_blank" rel="noreferrer" className="block opacity-70 transition-opacity hover:opacity-100">
                  <Image src={c.logoMono!} alt={c.name} width={120} height={32} className="h-7 w-auto" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 3. How we invest */}
      <section className="bg-surface-2">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-24 lg:grid-cols-[1fr_2fr] lg:px-10">
          <h2 className="font-display text-title font-light">How we invest</h2>
          <div className="grid gap-10 sm:grid-cols-3">
            <Practice title="Where we start">
              {fund.checkSize && fund.firstCheckStages
                ? `We usually lead at ${fund.firstCheckStages}, with a first check of ${fund.checkSize}.`
                : "We usually write the first institutional check, and we try to stay useful long after it."}
            </Practice>
            <Practice title="What we know">
              Seven sectors, each with a partner who follows its buyers, its regulation and its people closely.
            </Practice>
            <Practice title="Where we are">
              Offices in {site.offices.map((o) => o.city).join(", ").replace(/, ([^,]*)$/, " and $1")}, for companies that need a
              second market early.
            </Practice>
          </div>
        </div>
      </section>

      {/* 4. Featured portfolio */}
      {featured.length > 0 && (
        <section aria-labelledby="portfolio" className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-10">
          <SectionHead id="portfolio" title="Some of the companies we back" />
          <PortfolioGrid companies={featured} className="mt-12" />
          <MoreLink href="/portfolio" className="mt-10">
            Explore our portfolio
          </MoreLink>
        </section>
      )}

      {/* 5. Where we invest */}
      <section aria-labelledby="sectors" className="mx-auto max-w-7xl px-6 py-20 md:py-24 lg:px-10">
        <SectionHead
          id="sectors"
          title="Where we invest"
          intro="Each sector has a page that says what we look for and what we usually pass on, so you can tell quickly whether we're the right call."
        />
        <div className="mt-10 flex flex-wrap gap-2.5">
          {sectors.map((s) => (
            <Chip key={s.slug} href={portfolio.length ? `/portfolio?sector=${s.slug}` : `/sectors/${s.slug}`}>
              {s.name}
            </Chip>
          ))}
        </div>
        <MoreLink href="/sectors" className="mt-10">
          Read the sector theses
        </MoreLink>
      </section>

      {/* 6. Insights */}
      {insights.length > 0 && (
        <section aria-labelledby="insights" className="border-t border-line">
          <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-10">
            <SectionHead id="insights" title="Notes from the partners" intro="Theses on our sectors and memos on how we work." />
            <ul className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
              {insights.map((i) => (
                <li key={i.slug}>
                  <InsightCard insight={i} />
                </li>
              ))}
            </ul>
            <MoreLink href="/insights" className="mt-12">
              All insights
            </MoreLink>
          </div>
        </section>
      )}

      {/* 7. How we help */}
      {platform.length > 0 && (
        <section aria-labelledby="platform" className="border-t border-line">
          <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-10">
            <SectionHead id="platform" title="After the check" intro="What we do for companies once we've invested." />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {platform.map((p) => (
                <li key={p.slug} className="flex flex-col rounded-2xl bg-surface-2 p-7">
                  <h3 className="font-display text-2xl font-light">{p.title}</h3>
                  <p className="mt-3 text-sm text-muted">{p.body}</p>
                  {p.stat && <p className="mt-auto pt-6 text-sm font-medium">{p.stat}</p>}
                  {p.draft && <p className="meta mt-auto pt-6 !text-signal">Draft</p>}
                </li>
              ))}
            </ul>
            <MoreLink href="/platform" className="mt-10">
              How we help
            </MoreLink>
          </div>
        </section>
      )}

      {/* 8. About band. The negative margin cancels <main>'s bottom padding so the band meets the footer. */}
      <section className="-mb-28 bg-surface-2 md:-mb-32">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
            <h2 className="max-w-2xl font-display text-title font-light">{showStory ? about.headline : "About the firm"}</h2>
            <div>
              <p className="text-lg text-muted">{showStory ? about.story[0] : site.description}</p>
              <MoreLink href="/about" className="mt-6">
                Read on
              </MoreLink>
            </div>
          </div>

          <dl className={`mt-14 grid grid-cols-2 gap-x-8 gap-y-10 md:mt-16 ${stats.length + 1 <= 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
            {stats.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end border-t border-navy/15 pt-6">
                <dt className="meta mt-3">{f.label}</dt>
                <dd className="font-display text-5xl font-light tracking-tight md:text-6xl">{f.value}</dd>
              </div>
            ))}
            <div className="col-span-2 border-t border-navy/15 pt-6 md:col-span-1">
              <p className="text-lg">Building in one of our sectors?</p>
              <Button href="/contact" className="mt-4">
                Pitch us
              </Button>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}

function Practice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-navy/20 pt-4">
      <h3 className="meta">{title}</h3>
      <p className="mt-3 text-lg">{children}</p>
    </div>
  );
}
