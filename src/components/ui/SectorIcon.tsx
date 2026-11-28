import type { ReactNode } from "react";
import type { SceneKey } from "@/data/sectors";

const paths: Record<SceneKey, ReactNode> = {
  global: (
    <>
      <circle cx="20" cy="20" r="13" />
      <ellipse cx="20" cy="20" rx="6" ry="13" />
      <path d="M7 20h26M9 13h22M9 27h22" />
    </>
  ),
  health: <path d="M13 6c0 9 14 9 14 14s-14 5-14 14M27 6c0 9-14 9-14 14s14 5 14 14M15 11h10M15 29h10M17 20h6" />,
  food: (
    <>
      <path d="M20 6l11 6.5v13L20 32 9 25.5v-13z" />
      <path d="M20 13l5 3v6l-5 3-5-3v-6z" />
    </>
  ),
  lifecare: <path d="M20 32s-12-7-12-15a6.5 6.5 0 0112-3.5A6.5 6.5 0 0132 17c0 8-12 15-12 15zM12 20h5l2-4 3 7 2-3h4" />,
  cyber: (
    <>
      <path d="M20 6l11 4v8c0 7.5-4.7 12.5-11 15-6.3-2.5-11-7.5-11-15v-8z" />
      <path d="M15 19l4 4 7-8" />
    </>
  ),
  defense: (
    <>
      <circle cx="20" cy="20" r="13" />
      <circle cx="20" cy="20" r="7.5" />
      <path d="M20 20L29 11" />
      <circle cx="26" cy="23" r="1" />
    </>
  ),
  construction: <path d="M7 33h26M10 33V17l7-5v21M17 33V9l9 5v19M26 33V20l5 3v10M20 15v2M20 20v2M20 25v2" />,
};

export function SectorIcon({ scene, className }: { scene: SceneKey; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {paths[scene]}
    </svg>
  );
}
