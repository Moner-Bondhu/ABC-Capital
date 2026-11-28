import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-20 pb-10 lg:px-10">
      <p className="meta">404</p>
      <h1 className="mt-4 font-display text-display font-light">There&apos;s no page at this address.</h1>
      <p className="mt-6 text-xl text-muted">
        Try the <Link href="/" className="text-signal underline">home page</Link>, the list of{" "}
        <Link href="/sectors" className="text-signal underline">sectors</Link>, or <Link href="/contact" className="text-signal underline">get in touch</Link>.
      </p>
    </section>
  );
}
