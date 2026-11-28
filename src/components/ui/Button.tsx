import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const base = "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors";

const variants = {
  primary: "bg-navy text-white hover:bg-signal",
  secondary: "border border-line text-navy hover:border-navy",
  inverse: "bg-white text-navy hover:bg-surface-2",
} as const;

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
    </Link>
  );
}

/** The "Explore …" link that closes a section. */
export function MoreLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline", className)}>
      {children}
      <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
        →
      </span>
    </Link>
  );
}

export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("text-signal underline-offset-4 hover:underline", className)}>
      {children}
    </Link>
  );
}
