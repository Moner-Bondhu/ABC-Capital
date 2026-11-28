import { principles, stats } from "@/data/site";
import { Reveal } from "../ui/Reveal";
import { Eyebrow } from "../ui/SectionHeading";
import { StatCounter } from "../ui/StatCounter";

export function Thesis() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <Eyebrow>Our thesis</Eyebrow>
          <p className="mt-8 max-w-5xl text-[clamp(1.9rem,4.2vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.03em] text-slate-ink">
            The most important companies of the next decade will rebuild essential systems:{" "}
            <span className="font-serif font-normal italic text-accent">health, food, safety, shelter</span>{" "}
            and the networks that connect them. We exist to back them early, and to stay for the long run.
          </p>
        </Reveal>

        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-slate-ink/10 bg-slate-ink/10 md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1} className="bg-paper p-8 md:p-10">
              <span className="font-serif text-2xl italic text-accent">0{i + 1}</span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-slate-ink/70">{p.body}</p>
            </Reveal>
          ))}
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-y-12 border-t border-slate-ink/10 pt-12 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-2 text-sm text-slate-ink/60">{s.label}</dt>
              <dd className="text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.04em]">
                <StatCounter value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-xs text-slate-ink/40">Figures are illustrative placeholders.</p>
      </div>
    </section>
  );
}
