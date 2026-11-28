import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { InsightCard } from "@/components/insights/InsightCard";
import { InsightsExplorer } from "@/components/insights/InsightsExplorer";
import { PageHero } from "@/components/layout/PageHero";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { getInsights } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insights",
  description: "Theses, memos and news from the ABC Capital partners.",
};

export default function InsightsPage() {
  const insights = getInsights();
  if (insights.length === 0) notFound();
  const newsletter = Boolean(process.env.NEWSLETTER_WEBHOOK_URL);

  return (
    <>
      <PageHero
        title="Insights"
        intro="Theses on the markets we invest in, memos on how we work, and news from the firm and our companies."
      />
      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        <Suspense
          fallback={
            <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {insights.map((i) => (
                <li key={i.slug}>
                  <InsightCard insight={i} />
                </li>
              ))}
            </ul>
          }
        >
          <InsightsExplorer insights={insights} />
        </Suspense>
      </section>

      {newsletter && (
        <section className="mx-auto mt-24 max-w-7xl px-6 lg:px-10">
          <div className="grid gap-8 rounded-3xl bg-surface-2 p-8 md:grid-cols-2 md:items-center md:p-12">
            <div>
              <h2 className="font-display text-3xl font-light">Get new theses by email</h2>
              <p className="mt-2 text-muted">A short note when we publish something. Nothing else.</p>
            </div>
            <NewsletterForm />
          </div>
        </section>
      )}
    </>
  );
}
