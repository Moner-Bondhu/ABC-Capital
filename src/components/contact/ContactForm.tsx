"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent, type ReactNode } from "react";
import { sectors } from "@/data/sectors";
import { stages } from "@/data/site";
import { cn } from "@/lib/cn";

type Errors = Partial<Record<"name" | "email" | "company" | "sector" | "message" | "deck", string>>;

function validate(data: FormData): Errors {
  const e: Errors = {};
  const get = (k: string) => String(data.get(k) ?? "").trim();
  if (!get("name")) e.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) e.email = "Enter a valid email address.";
  if (!get("company")) e.company = "Company name is required.";
  if (!get("sector")) e.sector = "Choose the closest sector.";
  if (get("message").length < 30) e.message = "Give us a little more detail (30+ characters).";
  const deck = get("deck");
  if (deck && !/^https?:\/\/\S+\.\S+/.test(deck)) e.deck = "Deck link should start with http:// or https://";
  return e;
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const errs = validate(new FormData(form));
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus("sending");
    // TODO: send to a real endpoint (e.g. a Route Handler or CRM). Simulated for now.
    await new Promise((r) => setTimeout(r, 900));
    setStatus("sent");
    form.reset();
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-ink/10 bg-white p-8 shadow-[0_40px_80px_-50px_rgb(5_7_13/0.4)] md:p-12">
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div key="done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="py-16 text-center" role="status">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent text-white">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12l5 5 9-10" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <h2 className="mt-8 text-3xl font-semibold tracking-tight">Thank you, we&apos;ve got it.</h2>
            <p className="mx-auto mt-3 max-w-sm text-slate-ink/65">A member of our team will read your submission and get back to you within ten business days.</p>
            <button type="button" onClick={() => setStatus("idle")} className="mt-8 text-sm text-accent underline-offset-4 hover:underline">
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} noValidate onSubmit={onSubmit}>
            <h2 className="text-3xl font-semibold tracking-tight">Pitch us</h2>
            <p className="mt-2 text-slate-ink/60">All fields marked * are required.</p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <Field label="Your name *" name="name" error={errors.name}>
                <input name="name" autoComplete="name" className={inputCls(errors.name)} />
              </Field>
              <Field label="Email *" name="email" error={errors.email}>
                <input name="email" type="email" autoComplete="email" className={inputCls(errors.email)} />
              </Field>
              <Field label="Company *" name="company" error={errors.company}>
                <input name="company" autoComplete="organization" className={inputCls(errors.company)} />
              </Field>
              <Field label="Sector *" name="sector" error={errors.sector}>
                <select name="sector" defaultValue="" className={inputCls(errors.sector)}>
                  <option value="" disabled>Select a sector</option>
                  {sectors.map((s) => (
                    <option key={s.slug} value={s.slug}>{s.name}</option>
                  ))}
                  <option value="other">Other</option>
                </select>
              </Field>
              <fieldset className="sm:col-span-2">
                <legend className="text-sm font-medium text-slate-ink/80">Stage</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {stages.map((s, i) => (
                    <label key={s} className="cursor-pointer">
                      <input type="radio" name="stage" value={s} defaultChecked={i === 1} className="peer sr-only" />
                      <span className="inline-block rounded-full border border-slate-ink/15 px-4 py-2 text-sm text-slate-ink/70 transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-accent">
                        {s}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <Field label="What are you building? *" name="message" error={errors.message} className="sm:col-span-2">
                <textarea name="message" rows={5} className={inputCls(errors.message)} />
              </Field>
              <Field label="Deck link (optional)" name="deck" error={errors.deck} className="sm:col-span-2">
                <input name="deck" type="url" placeholder="https://" className={inputCls(errors.deck)} />
              </Field>
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 font-medium text-white shadow-[0_0_40px_-8px_rgb(59_130_246/0.8)] transition hover:bg-[#2563eb] disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Submit pitch"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function inputCls(error?: string) {
  return cn(
    "mt-2 block w-full rounded-xl border bg-paper/60 px-4 py-3 text-slate-ink outline-none transition focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/15",
    error ? "border-red-500" : "border-slate-ink/15",
  );
}

function Field({ label, name, error, children, className }: { label: string; name: string; error?: string; children: ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="text-sm font-medium text-slate-ink/80">{label}</span>
      {children}
      {error && (
        <span id={`${name}-error`} role="alert" className="mt-2 block text-sm text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}
