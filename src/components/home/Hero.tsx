import { LazyGlobe } from "../three/lazy";
import { Button } from "../ui/Button";
import { Marquee } from "../ui/Marquee";
import { Eyebrow } from "../ui/SectionHeading";
import { sectors } from "@/data/sectors";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="absolute inset-0 -z-10 lg:left-[30%]">
        <LazyGlobe />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/70 to-transparent lg:via-ink/40" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink to-transparent" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pt-32 pb-16 lg:px-10">
        <div className="max-w-3xl">
          <Eyebrow dark>Venture capital · Seed to growth</Eyebrow>
          <h1 className="mt-8 text-display font-semibold">
            Backing the <br className="hidden sm:block" />
            builders of <span className="font-serif font-normal italic text-gradient pr-2">what&apos;s next.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-mist md:text-xl">
            ABC Capital partners with founders in seven sectors that shape how the world lives, heals, eats, builds and stays secure, from the first cheque to global scale.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/sectors">Explore our sectors</Button>
            <Button href="/contact#pitch" variant="ghost-dark">Pitch us</Button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <Marquee
          items={sectors.map((s) => (
            <span key={s.slug} className="flex items-center gap-16 text-sm uppercase tracking-[0.22em] text-white/50">
              {s.name}
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
          ))}
        />
      </div>
    </section>
  );
}
