import type { ReactNode } from "react";

/** Header for inner pages. */
export function PageHero({ kicker, title, intro, children }: { kicker?: ReactNode; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <header className="mx-auto max-w-7xl px-6 pt-16 pb-12 md:pt-24 md:pb-16 lg:px-10">
      {kicker && <p className="meta mb-5">{kicker}</p>}
      <h1 className="max-w-5xl font-display text-display font-light">{title}</h1>
      {intro && <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">{intro}</p>}
      {children}
    </header>
  );
}
