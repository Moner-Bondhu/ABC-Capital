import Link from "next/link";
import type { ReactNode } from "react";
import { insightTypes } from "@/data/insights";
import { site } from "@/data/site";
import { getInsights } from "@/lib/content";
import { getNav } from "@/lib/nav";
import { NewsletterForm } from "../newsletter/NewsletterForm";
import { Logo } from "../ui/Logo";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  const socials = site.socials.filter((s) => s.href);
  const newsletter = Boolean(process.env.NEWSLETTER_WEBHOOK_URL);
  const insightCols = getInsights().length ? insightTypes.filter((t) => getInsights().some((i) => i.type === t.id)) : [];

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-6 pt-14 pb-8 lg:px-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Logo className="text-2xl" />
            <ul className="mt-5 space-y-1.5 text-sm">
              <li>
                <span className="text-white/55">Pitches: </span>
                <a href={`mailto:${site.pitchEmail}`} className="text-white/85 hover:text-white hover:underline">
                  {site.pitchEmail}
                </a>
              </li>
              <li>
                <span className="text-white/55">Everything else: </span>
                <a href={`mailto:${site.email}`} className="text-white/85 hover:text-white hover:underline">
                  {site.email}
                </a>
              </li>
            </ul>
            {newsletter && (
              <div className="mt-8 max-w-sm">
                <p className="mb-3 text-sm text-white/70">New theses and memos, when we publish them.</p>
                <NewsletterForm dark />
              </div>
            )}
          </div>

          <FooterCol title="Explore">
            {getNav().map((n) => (
              <FooterLink key={n.href} href={n.href}>
                {n.label}
              </FooterLink>
            ))}
            <FooterLink href="/contact">Contact</FooterLink>
          </FooterCol>
          {insightCols.length > 0 && (
            <FooterCol title="Insights">
              {insightCols.map((t) => (
                <FooterLink key={t.id} href={`/insights?type=${t.id}`}>
                  {t.label}
                </FooterLink>
              ))}
            </FooterCol>
          )}
          <FooterCol title="Offices">
            {site.offices.map((o) => (
              <li key={o.city} className="text-white/75">
                {o.city}
              </li>
            ))}
          </FooterCol>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="meta !text-white/45">
            © {year} {site.name}
          </p>
          {socials.length > 0 && (
            <ul className="flex gap-6 text-sm">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href!} target="_blank" rel="noreferrer" className="text-white/60 hover:text-white">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="meta !text-white/60">{title}</h3>
      <ul className="mt-4 space-y-2 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-white/75 hover:text-white">
        {children}
      </Link>
    </li>
  );
}
