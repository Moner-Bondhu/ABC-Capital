import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Section title with an optional intro beside it. The closing "Explore →" link sits at the end of the section. */
export function SectionHead({
  title,
  intro,
  id,
  dark,
  className,
}: {
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-6 md:grid-cols-2 md:items-end", className)}>
      <h2 id={id} className="font-display text-title font-light">
        {title}
      </h2>
      {intro && <p className={cn("max-w-xl text-lg", dark ? "text-white/75" : "text-muted")}>{intro}</p>}
    </div>
  );
}
