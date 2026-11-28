import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Infinite horizontal scroller; items are duplicated so the loop is seamless. */
export function Marquee({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <div className={cn("group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]", className)}>
      <div className="flex w-max animate-marquee gap-16 group-hover:[animation-play-state:paused]">
        {[...items, ...items].map((item, i) => (
          <div key={i} aria-hidden={i >= items.length} className="shrink-0">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
