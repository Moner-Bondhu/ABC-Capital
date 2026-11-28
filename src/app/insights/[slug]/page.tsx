import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA } from "@/components/home/CTA";
import { InsightCard, sectorLabel } from "@/components/insights/InsightCard";
import { Arrow } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { formatDate, getInsight, insights } from "@/data/insights";

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) return {};
  return { title: insight.title, description: insight.excerpt };
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) notFound();

  const more = insights.filter((i) => i.slug !== insight.slug).slice(0, 3);

  return (
    <>
      <header className="relative overflow-hidden bg-ink pt-40 pb-20 text-white md:pt-48">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
        <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]" />
        <div className="relative mx-auto max-w-4xl px-6">
          <Link href="/insights" className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white">
            <Arrow className="rotate-180" /> All insights
          </Link>
          <div className="mt-10">
            <Eyebrow dark>{sectorLabel(insight.sector)}</Eyebrow>
          </div>
          <h1 className="mt-6 text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.035em]">{insight.title}</h1>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mist">
            <span>{insight.author}</span>
            <time dateTime={insight.date}>{formatDate(insight.date)}</time>
            <span>{insight.readMinutes} min read</span>
          </p>
        </div>
      </header>

      <article className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <p className="font-serif text-3xl leading-snug italic text-slate-ink md:text-4xl">{insight.excerpt}</p>
          <div className="mt-12 space-y-7 text-lg leading-[1.8] text-slate-ink/80">
            {insight.body.map((para, i) => (
              <p
                key={i}
                className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-accent" : undefined}
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </article>

      <section className="bg-paper-2 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Eyebrow>Keep reading</Eyebrow>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {more.map((i) => (
              <InsightCard key={i.slug} insight={i} />
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
