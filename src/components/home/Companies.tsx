import { featuredCompanies } from "@/data/site";
import { Marquee } from "../ui/Marquee";
import { Reveal } from "../ui/Reveal";
import { Eyebrow } from "../ui/SectionHeading";

const marks = ["◆", "●", "▲", "■", "◐", "✦"];

export function Companies() {
  return (
    <section className="bg-paper py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Eyebrow>In good company</Eyebrow>
          <p className="max-w-md text-slate-ink/60">A selection of the founders we&apos;re proud to back. Names shown are placeholders.</p>
        </Reveal>
      </div>
      <Marquee
        className="mt-12"
        items={featuredCompanies.map((name, i) => (
          <span key={name} className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-slate-ink/45 transition-colors hover:text-slate-ink md:text-3xl">
            <span className="text-accent/70">{marks[i % marks.length]}</span>
            {name}
          </span>
        ))}
      />
    </section>
  );
}
