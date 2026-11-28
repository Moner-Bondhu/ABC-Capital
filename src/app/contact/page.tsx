import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Pitch ABC Capital or get in touch with our team.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let&apos;s build <span className="font-serif font-normal italic text-gradient">together.</span></>}
        intro="Founders: tell us what you're building. We read every submission and reply within ten business days."
      />
      <section id="pitch" className="scroll-mt-20 bg-paper py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1fr_1.6fr] lg:px-10">
          <Reveal className="space-y-12">
            <div>
              <Eyebrow>General</Eyebrow>
              <a href={`mailto:${site.email}`} className="mt-4 block font-serif text-3xl italic transition hover:text-accent">
                {site.email}
              </a>
            </div>
            <div>
              <Eyebrow>Pitches</Eyebrow>
              <a href={`mailto:${site.pitchEmail}`} className="mt-4 block font-serif text-3xl italic transition hover:text-accent">
                {site.pitchEmail}
              </a>
            </div>
            <div>
              <Eyebrow>Offices</Eyebrow>
              <ul className="mt-6 grid gap-6 sm:grid-cols-2">
                {site.offices.map((o) => (
                  <li key={o.city}>
                    <p className="text-lg font-semibold">{o.city}</p>
                    <p className="text-sm text-slate-ink/60">{o.address}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
