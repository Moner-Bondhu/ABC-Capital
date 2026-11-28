import Link from "next/link";
import { formatDate, type Insight } from "@/data/insights";
import { getSector } from "@/data/sectors";
import { Arrow } from "../ui/Button";

export function sectorLabel(slug: string) {
  return slug === "firm" ? "Firm" : (getSector(slug)?.name ?? slug);
}

export function InsightCard({ insight }: { insight: Insight }) {
  return (
    <Link
      href={`/insights/${insight.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-slate-ink/10 bg-white/60 p-8 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-white hover:shadow-[0_24px_60px_-30px_rgb(37_99_235/0.45)]"
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-slate-ink/50">
        <span className="text-accent">{sectorLabel(insight.sector)}</span>
        <time dateTime={insight.date}>{formatDate(insight.date)}</time>
      </div>
      <h3 className="mt-8 text-2xl font-semibold leading-tight tracking-tight">{insight.title}</h3>
      <p className="mt-4 leading-relaxed text-slate-ink/65">{insight.excerpt}</p>
      <span className="mt-auto flex items-center justify-between pt-10 text-sm text-slate-ink/60">
        {insight.readMinutes} min read
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-ink/15 transition group-hover:border-accent group-hover:bg-accent group-hover:text-white">
          <Arrow />
        </span>
      </span>
    </Link>
  );
}
