import Link from "next/link";
import type { ReactNode } from "react";
import { sectors } from "@/data/sectors";
import { nav, site } from "@/data/site";
import { Logo } from "../ui/Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-10 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm text-mist">{site.description}</p>
            <a href={`mailto:${site.email}`} className="mt-8 inline-block font-serif text-3xl italic text-white transition hover:text-accent-glow">
              {site.email}
            </a>
          </div>
          <FooterCol title="Sectors">
            {sectors.map((s) => (
              <FooterLink key={s.slug} href={`/sectors/${s.slug}`}>{s.name}</FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Firm">
            <FooterLink href="/">Home</FooterLink>
            {nav.map((n) => (
              <FooterLink key={n.href} href={n.href}>{n.label}</FooterLink>
            ))}
            <FooterLink href="/contact#pitch">Pitch us</FooterLink>
          </FooterCol>
          <FooterCol title="Offices">
            {site.offices.map((o) => (
              <li key={o.city} className="text-mist">
                <span className="text-white">{o.city}</span>
                <span className="block text-sm">{o.region}</span>
              </li>
            ))}
          </FooterCol>
        </div>

        <p aria-hidden className="mt-24 select-none text-[clamp(4rem,17vw,15rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-white/[0.06]">
          ABC Capital
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-mist md:flex-row md:items-center md:justify-between">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <div className="flex gap-6">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="transition hover:text-white">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-accent-glow">{title}</h3>
      <ul className="mt-6 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-mist transition hover:text-white">
        {children}
      </Link>
    </li>
  );
}
