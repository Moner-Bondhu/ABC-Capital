import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { PortfolioExplorer } from "@/components/portfolio/PortfolioExplorer";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { getPortfolio } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Companies ABC Capital has invested in.",
};

export default function PortfolioPage() {
  const companies = getPortfolio();
  if (companies.length === 0) notFound();

  return (
    <>
      <PageHero title="The companies we back" intro="Filter by sector or by the stage at which we first invested." />
      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* The fallback is the full, unfiltered grid: it is what renders before the URL filters are read. */}
        <Suspense fallback={<PortfolioGrid companies={companies} />}>
          <PortfolioExplorer companies={companies} />
        </Suspense>
      </section>
    </>
  );
}
