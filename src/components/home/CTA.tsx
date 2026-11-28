import type { ReactNode } from "react";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

export function CTA({ title, body }: { title?: ReactNode; body?: string }) {
  return (
    <section className="bg-paper px-4 py-4 md:px-6 md:py-6">
      <div className="relative isolate overflow-hidden rounded-3xl bg-ink px-6 py-24 text-white md:px-16 md:py-32">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden className="pointer-events-none absolute -bottom-48 left-1/2 -z-10 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-accent/35 blur-[140px]" />
        <Reveal className="mx-auto max-w-4xl text-center">
          <h2 className="text-title font-semibold">
            {title ?? (
              <>
                Building something <span className="font-serif font-normal italic text-gradient">essential?</span>
              </>
            )}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-mist">
            {body ?? "We read every deck. If you're working on a hard problem in one of our sectors, we'd love to hear from you."}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="/contact#pitch">Pitch ABC Capital</Button>
            <Button href="/insights" variant="ghost-dark">Read our thinking</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
