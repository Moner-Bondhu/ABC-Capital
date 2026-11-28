import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/layout/PageHero";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send ABC Capital your company, or get in touch with the team.",
};

export default function ContactPage() {
  // The form is shown only when submissions have somewhere to go (see /api/pitch).
  const formEnabled = Boolean(process.env.PITCH_WEBHOOK_URL);

  return (
    <>
      <PageHero
        title="Tell us what you're building"
        intro={
          <>
            Founders: a few lines on what you&apos;re building and who it&apos;s for is enough to start. Attach or link a deck if you
            have one. A warm introduction is welcome, but you don&apos;t need one.
            {site.replyTime && ` We reply to every pitch within ${site.replyTime}.`}
          </>
        }
      />
      <section id="pitch" className="mx-auto grid max-w-7xl scroll-mt-20 gap-16 px-6 lg:grid-cols-[1fr_1.6fr] lg:px-10">
        <div className="space-y-10 border-t border-line pt-6">
          <div>
            <h2 className="meta">Pitches</h2>
            <a href={`mailto:${site.pitchEmail}`} className="mt-2 block font-display text-2xl text-signal hover:underline">
              {site.pitchEmail}
            </a>
          </div>
          <div>
            <h2 className="meta">Everything else</h2>
            <a href={`mailto:${site.email}`} className="mt-2 block font-display text-2xl hover:underline">
              {site.email}
            </a>
          </div>
          <div>
            <h2 className="meta">Offices</h2>
            <ul className="mt-3 grid gap-5 sm:grid-cols-2">
              {site.offices.map((o) => (
                <li key={o.city}>
                  <p className="font-display text-xl">{o.city}</p>
                  <p className="text-base text-muted">{o.address}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {formEnabled ? (
          <ContactForm />
        ) : (
          <div className="rounded-3xl bg-surface-2 p-8 md:p-12">
            <h2 className="font-display text-title font-light">How to pitch us</h2>
            <ol className="prose-measure mt-6 list-decimal space-y-3 pl-5">
              <li>
                Email <a href={`mailto:${site.pitchEmail}`} className="text-signal underline">{site.pitchEmail}</a> with the company name in the
                subject line.
              </li>
              <li>In two or three sentences, say what you&apos;re building, who buys it, and what has happened so far.</li>
              <li>Link a deck if you have one. We read it before replying, so there&apos;s no need to ask for a call first.</li>
            </ol>
          </div>
        )}
      </section>
    </>
  );
}
