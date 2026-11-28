import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlatformIcon } from "@/components/platform/PlatformIcon";
import { ScenePanel } from "@/components/three/ScenePanel";
import { Button, MoreLink } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";
import { getPlatform } from "@/lib/content";

export const metadata: Metadata = {
  title: "Platform",
  description: "What ABC Capital does for companies after investing.",
};

export default function PlatformPage() {
  const items = getPlatform();
  if (items.length === 0) notFound();

  return (
    <>
      {/* Hero */}
      <header className="mx-auto grid max-w-7xl items-center gap-10 px-6 pt-14 pb-16 md:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:px-10">
        <div className="min-w-0">
          <p className="meta">Platform</p>
          <h1 className="mt-6 font-display text-display font-light">After the check</h1>
          <p className="mt-6 max-w-xl text-xl text-muted">
            What we do for the companies we back once the round has closed: people, customers, a second market, and the rules
            of the industries we invest in.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {items.map((p) => (
              <li key={p.slug}>
                <a href={`#${p.slug}`} className="inline-flex rounded-full border border-line px-4 py-1.5 text-sm hover:border-navy">
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href="/contact">Pitch us</Button>
          </div>
        </div>
        <ScenePanel scene="platform" className="mx-auto max-w-xl lg:max-w-none" />
      </header>

      {/* Items */}
      <section aria-labelledby="what-we-do" className="mx-auto max-w-7xl px-6 pt-8 lg:px-10">
        <SectionHead id="what-we-do" title="What we do" intro="Four kinds of help, run by the partners and the platform team." />
        <ol className="mt-12 grid gap-4 md:grid-cols-2">
          {items.map((p, i) => (
            <li
              key={p.slug}
              id={p.slug}
              className="flex min-h-80 scroll-mt-24 flex-col rounded-3xl bg-surface-2 p-8 transition-colors hover:bg-[#eef1f6] md:p-10"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-signal">
                  <PlatformIcon slug={p.slug} className="h-9 w-9" />
                </span>
                <span className="meta">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h2 className="mt-10 font-display text-3xl font-light md:text-4xl">{p.title}</h2>
              <p className="mt-4 max-w-md text-muted">{p.body}</p>
              <div className="mt-auto pt-8">
                {p.stat && <p className="font-display text-3xl font-light">{p.stat}</p>}
                {p.draft && <p className="meta !text-signal">Draft, shown in development only</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Offices */}
      <section className="mx-auto mt-24 max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 rounded-3xl border border-line p-8 md:p-12 lg:grid-cols-[1fr_2fr] lg:items-end">
          <div>
            <h2 className="font-display text-title font-light">Where our people are</h2>
            <p className="mt-4 text-muted">For introductions, hires and customers in a second market.</p>
            <MoreLink href="/about" className="mt-6">
              About the firm
            </MoreLink>
          </div>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
            {site.offices.map((o) => (
              <li key={o.city} className="border-t border-line pt-4">
                <p className="font-display text-2xl font-light">{o.city}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto mt-6 max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-8 rounded-3xl bg-navy p-10 text-white md:flex-row md:items-center md:justify-between md:p-14">
          <p className="max-w-2xl font-display text-3xl font-light">
            If you&apos;re building in one of our sectors, we&apos;d like to hear about it.
          </p>
          <Button href="/contact" variant="inverse" className="shrink-0">
            Pitch us
          </Button>
        </div>
      </section>
    </>
  );
}
