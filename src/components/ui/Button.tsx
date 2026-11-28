import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost-dark" | "ghost-light" | "dark";

const styles: Record<Variant, string> = {
  primary: "bg-accent text-white hover:bg-[#2563eb] shadow-[0_0_40px_-8px_rgb(59_130_246/0.8)]",
  "ghost-dark": "border border-white/20 text-white hover:border-white/60 hover:bg-white/5",
  "ghost-light": "border border-slate-ink/20 text-slate-ink hover:border-slate-ink/60",
  dark: "bg-ink text-white hover:bg-panel",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
        styles[variant],
        className,
      )}
    >
      {children}
      <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className={cn("h-3.5 w-3.5", className)} fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
