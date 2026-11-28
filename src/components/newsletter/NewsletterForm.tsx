"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";

/** Email signup. Render it only when NEWSLETTER_WEBHOOK_URL is set (see newsletterEnabled). */
export function NewsletterForm({ dark }: { dark?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error" | "invalid">("idle");

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email ?? "").trim())) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
    }).catch(() => null);
    if (res?.ok) {
      setStatus("done");
      form.reset();
    } else {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p role="status" className={dark ? "text-white" : "text-navy"}>
        Thanks. You&apos;re on the list.
      </p>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="flex max-w-md gap-2">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          aria-invalid={status === "invalid"}
          className={cn(
            "min-w-0 flex-1 rounded-full border px-4 py-2.5 text-sm outline-none",
            dark
              ? "border-white/25 bg-transparent text-white placeholder:text-white/50 focus:border-white"
              : "border-line bg-white text-navy placeholder:text-steel focus:border-navy",
          )}
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className={cn(
            "rounded-full px-5 py-2.5 text-sm font-medium transition-colors disabled:opacity-60",
            dark ? "bg-white text-navy hover:bg-surface-2" : "bg-navy text-white hover:bg-signal",
          )}
        >
          Subscribe
        </button>
      </div>
      {(status === "invalid" || status === "error") && (
        <p role="alert" className={cn("mt-2 text-sm", dark ? "text-white/80" : "text-muted")}>
          {status === "invalid" ? "Please enter a valid email address." : "That didn't go through. Please try again later."}
        </p>
      )}
    </form>
  );
}
