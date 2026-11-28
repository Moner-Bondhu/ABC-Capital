import type { ReactNode } from "react";
import { Eyebrow } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

/** Dark page header used by inner pages, so the nav always sits on dark. */
export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ink pt-40 pb-24 text-white md:pt-48 md:pb-32">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-accent/25 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <h1 className="mt-8 max-w-5xl text-display font-semibold">{title}</h1>
          {intro && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mist md:text-xl">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
