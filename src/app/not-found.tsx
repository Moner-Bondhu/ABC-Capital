import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink text-white">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 h-[30rem] w-[30rem] -translate-1/2 rounded-full bg-accent/25 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <p className="font-serif text-2xl italic text-accent-glow">404</p>
        <h1 className="mt-6 text-display font-semibold">This page is still in stealth.</h1>
        <p className="mt-6 max-w-lg text-lg text-mist">We couldn&apos;t find what you were looking for. It may have moved, or never existed.</p>
        <div className="mt-10">
          <Button href="/">Back to home</Button>
        </div>
      </div>
    </section>
  );
}
