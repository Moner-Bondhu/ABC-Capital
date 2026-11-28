import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return <span className={cn("font-display text-xl font-semibold tracking-tight", className)}>ABC Capital</span>;
}
