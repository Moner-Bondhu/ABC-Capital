import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function chipClass(active = false, dark = false) {
  return cn(
    "inline-flex items-center rounded-full border px-4 py-1.5 text-sm transition-colors",
    dark
      ? active
        ? "border-white bg-white text-navy"
        : "border-white/25 text-white/85 hover:border-white"
      : active
        ? "border-navy bg-navy text-white"
        : "border-line text-navy hover:border-navy",
  );
}

export function Chip({
  href,
  children,
  active,
  dark,
  scroll,
}: {
  href: string;
  children: ReactNode;
  active?: boolean;
  dark?: boolean;
  scroll?: boolean;
}) {
  return (
    <Link href={href} scroll={scroll} aria-current={active ? "true" : undefined} className={chipClass(active, dark)}>
      {children}
    </Link>
  );
}
