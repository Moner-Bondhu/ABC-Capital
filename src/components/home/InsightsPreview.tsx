import Link from "next/link";
import { insights } from "@/data/insights";
import { InsightCard } from "../insights/InsightCard";
import { Arrow } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function InsightsPreview() {
  const latest = [...insights].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <section className="bg-paper-2 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Insights"
            title={<>Ideas we&apos;re <span className="font-serif font-normal italic text-accent">thinking about</span></>}
          />
          <Link href="/insights" className="inline-flex shrink-0 items-center gap-2 text-sm text-slate-ink/70 transition hover:text-slate-ink">
            All insights <Arrow />
          </Link>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {latest.map((i, idx) => (
            <Reveal key={i.slug} delay={idx * 0.1}>
              <InsightCard insight={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
