"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { Logo } from "../ui/Logo";

export function Nav({ items }: { items: { label: string; href: string }[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={cn("sticky top-0 z-50 border-b border-line", open ? "bg-white" : "bg-white/90 backdrop-blur-md")}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        <Link href="/" aria-label="ABC Capital home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden flex-1 items-center gap-7 lg:flex">
          {items.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn("text-sm transition-colors", active ? "font-medium text-navy" : "text-muted hover:text-navy")}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-full bg-navy px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-signal sm:inline-flex"
          >
            Pitch us
          </Link>
          <button
            type="button"
            className="-mr-1 inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-sm font-medium lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden className="relative block h-2.5 w-3.5">
              <span
                className={cn(
                  "absolute left-0 block h-[1.5px] w-3.5 bg-navy transition-transform duration-200",
                  open ? "top-1 rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 block h-[1.5px] w-3.5 bg-navy transition-transform duration-200",
                  open ? "top-1 -rotate-45" : "top-2",
                )}
              />
            </span>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto bg-white lg:hidden"
      >
        <div className="flex min-h-full flex-col px-6 pt-6 pb-8">
          <nav aria-label="Mobile">
            <ul>
              {[{ label: "Home", href: "/" }, ...items].map((item, i) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} className="border-b border-line">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-4 transition-colors",
                        active ? "text-signal" : "text-navy active:text-signal",
                      )}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="meta w-5">{String(i + 1).padStart(2, "0")}</span>
                        <span className="font-display text-2xl">{item.label}</span>
                      </span>
                      <span aria-hidden className={cn("text-lg", active ? "text-signal" : "text-steel")}>
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto pt-10">
            <Link
              href="/contact"
              className="block rounded-full bg-navy px-6 py-3.5 text-center font-medium text-white transition-colors active:bg-signal"
            >
              Pitch us
            </Link>
            <dl className="mt-8 grid grid-cols-2 gap-6 text-sm">
              <div>
                <dt className="meta">Pitches</dt>
                <dd className="mt-1">
                  <a href={`mailto:${site.pitchEmail}`} className="text-navy underline-offset-4 hover:underline">
                    {site.pitchEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="meta">Offices</dt>
                <dd className="mt-1 text-muted">{site.offices.map((o) => o.city).join(" · ")}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </header>
  );
}
