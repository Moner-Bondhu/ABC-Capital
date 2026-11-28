import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

export function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={cn("flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em]", dark ? "text-accent-glow" : "text-accent")}>
      <span className={cn("h-px w-8", dark ? "bg-accent-glow" : "bg-accent")} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2 className={cn("mt-6 text-title font-semibold", dark ? "text-white" : "text-slate-ink")}>{title}</h2>
      {intro && <p className={cn("mt-6 max-w-2xl text-lg leading-relaxed", dark ? "text-mist" : "text-slate-ink/70")}>{intro}</p>}
    </Reveal>
  );
}
