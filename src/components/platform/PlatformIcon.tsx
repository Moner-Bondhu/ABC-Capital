/** Simple line icons for the platform items, keyed by item slug. Unknown slugs get a generic mark. */
export function PlatformIcon({ slug, className }: { slug: string; className?: string }) {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
  switch (slug) {
    case "hiring":
      return (
        <svg {...common}>
          <circle cx="18" cy="17" r="6" />
          <path d="M7 38c1.5-7 6-10.5 11-10.5S27.5 31 29 38" />
          <circle cx="33" cy="19" r="4.5" />
          <path d="M31 28c4-.5 8.5 2 10 9" />
          <path d="M38 8v8M34 12h8" />
        </svg>
      );
    case "customers":
      return (
        <svg {...common}>
          <rect x="6" y="10" width="14" height="14" rx="3" />
          <rect x="28" y="24" width="14" height="14" rx="3" />
          <path d="M20 17h8a6 6 0 0 1 6 6v1" />
          <path d="M31 21l3 3 3-3" />
          <path d="M28 31h-8a6 6 0 0 1-6-6v-1" />
        </svg>
      );
    case "second-market":
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="16" />
          <path d="M8 24h32M24 8c5 5 6 11 6 16s-1 11-6 16c-5-5-6-11-6-16s1-11 6-16z" />
        </svg>
      );
    case "regulation":
      return (
        <svg {...common}>
          <path d="M14 6h15l7 7v29H14z" />
          <path d="M29 6v7h7" />
          <path d="M19 22h12M19 28h12M19 34h7" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="24" cy="24" r="6" />
          <circle cx="24" cy="24" r="16" />
        </svg>
      );
  }
}
