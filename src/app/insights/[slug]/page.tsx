import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InsightCard, bylineText, sectorLabel, typeLabel } from "@/components/insights/InsightCard";
import { SectionHead } from "@/components/ui/SectionHeading";
import { bylineFor, formatDate, getInsight, insights, readMinutes } from "@/data/insights";

export function generateStaticParams() {
  // Next needs at least one param; "none" has no post behind it, so it 404s.
  return insights.length ? insights.map((i) => ({ slug: i.slug })) : [{ slug: "none" }];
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

  const author = bylineFor(insight);
  const more = insights.filter((i) => i.slug !== insight.slug).slice(0, 3);

  return (
    <>
      <article>
        <header className="mx-auto max-w-4xl px-6 pt-14 md:pt-20">
          <p className="meta">
            <Link href="/insights" className="hover:text-navy">
              Insights
            </Link>{" "}
            /{" "}
            <Link href={`/insights?type=${insight.type}`} className="hover:text-navy">
              {typeLabel(insight)}
            </Link>{" "}
            / {sectorLabel(insight.sector)}
            {insight.draft && <span className="ml-3 rounded-full bg-signal px-2 py-0.5 !text-white">Draft, not published</span>}
          </p>
          <h1 className="mt-6 font-display text-display font-light">{insight.title}</h1>
          <p className="mt-6 text-xl text-muted">{insight.excerpt}</p>

          <div className="mt-8 flex items-center gap-4 border-y border-line py-4">
            {author?.photo && (
              <Image src={author.photo} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
            )}
            <div>
              <p className="text-sm font-medium">
                {author ? (
                  <Link href={`/team#${author.slug}`} className="hover:underline">
                    {author.name}
                  </Link>
                ) : (
                  bylineText(insight)
                )}
                {author && <span className="font-normal text-muted">, {author.role}</span>}
              </p>
              <p className="meta mt-0.5">
                <time dateTime={insight.date}>{formatDate(insight.date)}</time> · {readMinutes(insight)} min read
              </p>
            </div>
          </div>
        </header>

        {insight.cover && (
          <div className="mx-auto mt-10 max-w-6xl px-6">
            <div className="relative aspect-[2/1] overflow-hidden rounded-3xl bg-surface-2">
              <Image src={insight.cover} alt="" fill sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" priority />
            </div>
          </div>
        )}

        <div className="mx-auto mt-10 max-w-4xl px-6">
          <div className="prose-measure space-y-6 text-lg leading-[1.8]">
            {insight.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section aria-labelledby="more" className="mx-auto mt-24 max-w-7xl border-t border-line px-6 pt-16 lg:px-10">
          <SectionHead id="more" title="Keep reading" />
          <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {more.map((i) => (
              <li key={i.slug}>
                <InsightCard insight={i} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
