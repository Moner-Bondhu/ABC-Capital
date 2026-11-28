"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { sectors } from "@/data/sectors";
import { site, stages } from "@/data/site";
import { cn } from "@/lib/cn";

type Errors = Partial<Record<"name" | "email" | "company" | "sector" | "message" | "deck", string>>;

function validate(data: FormData): Errors {
  const e: Errors = {};
  const get = (k: string) => String(data.get(k) ?? "").trim();
  if (!get("name")) e.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) e.email = "Enter a valid email address.";
  if (!get("company")) e.company = "Company name is required.";
  if (!get("sector")) e.sector = "Choose the closest sector.";
  if (get("message").length < 30) e.message = "A couple of sentences, please (30 characters or more).";
  const deck = get("deck");
  if (deck && !/^https?:\/\/\S+\.\S+/.test(deck)) e.deck = "The link should start with http:// or https://";
  return e;
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    setStatus("sending");
    const res = await fetch("/api/pitch", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(Object.fromEntries(data)),
    }).catch(() => null);
    if (res?.ok) {
      setStatus("sent");
      form.reset();
    } else {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-3xl bg-surface-2 p-8 md:p-12">
        <h2 className="font-display text-title font-light">Thanks, we have it.</h2>
        <p className="mt-3 text-muted">
          {site.replyTime
            ? `One of the partners will read it and reply within ${site.replyTime}.`
            : "One of the partners will read it and get back to you."}
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-medium text-signal hover:underline">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-3xl bg-surface-2 p-8 md:p-12">
      <h2 className="font-display text-title font-light">Tell us about your company</h2>
      <p className="meta mt-2">Fields marked * are required.</p>

      {/* Honeypot for bots; hidden from people and screen readers. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field label="Your name *" name="name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" aria-invalid={!!errors.name} className={inputCls(errors.name)} />
        </Field>
        <Field label="Email *" name="email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} className={inputCls(errors.email)} />
        </Field>
        <Field label="Company *" name="company" error={errors.company}>
          <input id="company" name="company" autoComplete="organization" aria-invalid={!!errors.company} className={inputCls(errors.company)} />
        </Field>
        <Field label="Sector *" name="sector" error={errors.sector}>
          <select id="sector" name="sector" defaultValue="" aria-invalid={!!errors.sector} className={inputCls(errors.sector)}>
            <option value="" disabled>
              Choose one
            </option>
            {sectors.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
            <option value="other">Something else</option>
          </select>
        </Field>
        <fieldset className="sm:col-span-2">
          <legend className="meta">Stage</legend>
          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
            {stages.map((s, i) => (
              <label key={s} className="flex cursor-pointer items-center gap-2 text-base">
                <input type="radio" name="stage" value={s} defaultChecked={i === 1} className="accent-navy" />
                {s}
              </label>
            ))}
          </div>
        </fieldset>
        <Field label="What are you building, and for whom? *" name="message" error={errors.message} className="sm:col-span-2">
          <textarea id="message" name="message" rows={6} aria-invalid={!!errors.message} className={inputCls(errors.message)} />
        </Field>
        <Field label="Link to your deck" name="deck" error={errors.deck} className="sm:col-span-2">
          <input id="deck" name="deck" type="url" placeholder="https://" aria-invalid={!!errors.deck} className={inputCls(errors.deck)} />
        </Field>
      </div>

      {status === "failed" && (
        <p role="alert" className="mt-6 text-red-700">
          That didn&apos;t go through. Please email it to{" "}
          <a href={`mailto:${site.pitchEmail}`} className="underline">
            {site.pitchEmail}
          </a>{" "}
          instead.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-8 rounded-full bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-signal disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send"}
      </button>
    </form>
  );
}

function inputCls(error?: string) {
  return cn(
    "mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-navy outline-none focus:border-navy",
    error ? "border-red-600" : "border-line",
  );
}

function Field({ label, name, error, children, className }: { label: string; name: string; error?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="meta">
        {label}
      </label>
      {children}
      {error && (
        <span id={`${name}-error`} role="alert" className="mt-1 block text-sm text-red-700">
          {error}
        </span>
      )}
    </div>
  );
}
