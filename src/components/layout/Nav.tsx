"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/data/site";
import { cn } from "@/lib/cn";
import { Logo } from "../ui/Logo";

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-white transition-all duration-500",
        scrolled || open ? "border-b border-white/10 bg-ink/75 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" aria-label="ABC Capital home" className="relative z-10">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-10 md:flex">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative text-sm transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-accent-glow after:transition-all after:duration-300",
                  active ? "text-white after:w-full" : "text-white/70 after:w-0 hover:text-white hover:after:w-full",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact#pitch"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-accent-soft"
          >
            Pitch us
          </Link>
        </nav>

        <button
          type="button"
          className="relative z-10 -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-3 w-6">
            <span className={cn("absolute left-0 h-px w-6 bg-white transition-all duration-300", open ? "top-1.5 rotate-45" : "top-0")} />
            <span className={cn("absolute left-0 h-px w-6 bg-white transition-all duration-300", open ? "top-1.5 -rotate-45" : "top-3")} />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4.5rem)] border-t border-white/10 bg-ink px-6 pt-10 md:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col gap-2">
          {[{ label: "Home", href: "/" }, ...nav].map((item) => (
            <Link key={item.href} href={item.href} className="border-b border-white/10 py-5 text-4xl font-semibold tracking-tight">
              {item.label}
            </Link>
          ))}
          <Link href="/contact#pitch" className="mt-8 rounded-full bg-accent px-6 py-4 text-center font-medium">
            Pitch us
          </Link>
        </nav>
      </div>
    </header>
  );
}
