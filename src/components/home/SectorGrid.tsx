"use client";

import Link from "next/link";
import { useRef, type PointerEvent } from "react";
import { sectors, type Sector } from "@/data/sectors";
import { Arrow } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { SectorIcon } from "../ui/SectorIcon";

function Card({ sector, index }: { sector: Sector; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 6}deg)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <Link
      ref={ref}
      href={`/sectors/${sector.slug}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="group relative flex h-full min-h-72 flex-col overflow-hidden rounded-2xl border border-white/10 bg-panel p-8 text-white transition-[transform,border-color] duration-300 ease-out hover:border-accent/60"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgb(59 130 246 / 0.22), transparent 60%)" }}
      />
      <div className="relative flex items-start justify-between">
        <SectorIcon scene={sector.scene} className="h-10 w-10 text-accent-glow" />
        <span className="font-serif text-lg italic text-white/40">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="relative mt-auto pt-12 text-2xl font-semibold tracking-tight">{sector.name}</h3>
      <p className="relative mt-3 text-sm leading-relaxed text-mist">{sector.short}</p>
      <span className="relative mt-6 inline-flex items-center gap-2 text-sm text-accent-glow">
        Explore <Arrow className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function SectorGrid() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            dark
            eyebrow="Where we invest"
            title={<>Seven sectors. <span className="font-serif font-normal italic text-accent-glow">One conviction.</span></>}
            intro="We go deep rather than broad. Each sector has a dedicated team, a thesis we publish, and a network built over years."
          />
          <Link href="/sectors" className="inline-flex shrink-0 items-center gap-2 text-sm text-white/70 transition hover:text-white">
            All sectors <Arrow />
          </Link>
        </div>
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 0.08} className={i === 0 ? "sm:col-span-2" : undefined}>
              <Card sector={s} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
