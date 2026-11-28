import type { Metadata } from "next";
import { GlobeFigure } from "@/components/home/GlobeFigure";
import { PageHero } from "@/components/layout/PageHero";
import { Button, MoreLink } from "@/components/ui/Button";
import { about } from "@/data/about";
import { site } from "@/data/site";
import { getTeam } from "@/lib/content";
import { fundFacts } from "@/lib/fund";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
};

const isDev = process.env.NODE_ENV !== "production";

export default function AboutPage() {
  const showStory = isDev || !about.draft;
  const facts = fundFacts();

  return (
    <>
      <PageHero
        kicker={showStory && about.draft ? "Draft story, shown in development only" : undefined}
        title={showStory ? about.headline : "About ABC Capital"}
        intro={showStory ? undefined : site.description}
      />

      {showStory && (
        <section className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_2fr] lg:px-10">
          <p className="meta lg:pt-2">Our story</p>
          <div className="prose-measure space-y-5 text-lg leading-[1.8]">
            {about.story.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {facts.length > 0 && (
        <section className="mx-auto mt-20 max-w-7xl px-6 lg:px-10">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="border-t border-line pt-4">
                <dd className="font-display text-5xl font-light">{f.value}</dd>
                <dt className="meta mt-2">{f.label}</dt>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="mt-24 bg-surface-2">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10">
          <div>
            <h2 className="font-display text-title font-light">Four offices</h2>
            <p className="mt-4 max-w-md text-lg text-muted">
              Many of our companies need customers in a second country early. Having people there makes that a practical step.
            </p>
            <ul className="mt-10 grid gap-8 sm:grid-cols-2">
              {site.offices.map((o) => (
                <li key={o.city} className="border-t border-navy/20 pt-4">
                  <p className="font-display text-2xl font-light">{o.city}</p>
                  <p className="mt-1 text-sm text-muted">{o.address}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="mx-auto w-full max-w-lg">
            <GlobeFigure caption={false} />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 lg:px-10">
        <p className="font-display text-3xl font-light">Building in one of our sectors?</p>
        <div className="flex flex-wrap items-center gap-6">
          {getTeam().length > 0 && <MoreLink href="/team">Meet the team</MoreLink>}
          <Button href="/contact">Pitch us</Button>
        </div>
      </section>
    </>
  );
}
