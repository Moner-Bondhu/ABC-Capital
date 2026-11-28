import type { Metadata } from "next";
import { InsightsExplorer } from "@/components/insights/InsightsExplorer";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Insights",
  description: "Essays, theses and field notes from the ABC Capital team.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title={<>Thinking <span className="font-serif font-normal italic text-gradient">out loud.</span></>}
        intro="Our theses, essays and field notes, written for founders and anyone curious about where technology is taking the essential industries."
      />
      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <InsightsExplorer />
        </div>
      </section>
    </>
  );
}
