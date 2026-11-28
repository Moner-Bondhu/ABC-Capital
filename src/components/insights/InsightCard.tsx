import Image from "next/image";
import Link from "next/link";
import { bylineFor, formatDate, insightTypes, type Insight } from "@/data/insights";
import { getSector } from "@/data/sectors";
import { cn } from "@/lib/cn";

export function sectorLabel(slug: string) {
  return slug === "firm" ? "The firm" : (getSector(slug)?.name ?? slug);
}

export function typeLabel(i: Insight) {
  return insightTypes.find((t) => t.id === i.type)?.singular ?? i.type;
}

export function bylineText(i: Insight) {
  return bylineFor(i)?.name ?? "ABC Capital";
}

/** Cover: the image if there is one, otherwise a navy typographic cover. */
function Cover({ insight, large }: { insight: Insight; large?: boolean }) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl bg-navy-2", large ? "aspect-[16/9]" : "aspect-[16/10]")}>
      {insight.cover ? (
        <Image
          src={insight.cover}
          alt=""
          fill
          sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col justify-between p-6 text-white transition-transform duration-500 ease-out group-hover:scale-105">
          <span className="meta !text-white/60">{sectorLabel(insight.sector)}</span>
          <span aria-hidden className={cn("font-display font-light italic leading-none text-white/90", large ? "text-7xl md:text-8xl" : "text-5xl")}>
            {typeLabel(insight)}
          </span>
        </div>
      )}
      {insight.draft && (
        <span className="absolute top-3 right-3 rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-navy">Draft</span>
      )}
    </div>
  );
}

export function InsightCard({ insight, large }: { insight: Insight; large?: boolean }) {
  return (
    <Link href={`/insights/${insight.slug}`} className={cn("group block", large && "lg:grid lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-10")}>
      <Cover insight={insight} large={large} />
      <div className={large ? "mt-5 lg:mt-0" : "mt-5"}>
        <p className="meta">
          {typeLabel(insight)} · <time dateTime={insight.date}>{formatDate(insight.date)}</time>
        </p>
        <h3 className={cn("mt-2 font-display font-light group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4", large ? "text-4xl" : "text-2xl")}>
          {insight.title}
        </h3>
        <p className="mt-2 text-muted">{insight.excerpt}</p>
        <p className="mt-3 text-sm">By {bylineText(insight)}</p>
      </div>
    </Link>
  );
}
