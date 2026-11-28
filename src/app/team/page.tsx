import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { TeamExplorer } from "@/components/team/TeamExplorer";
import { TeamGrid } from "@/components/team/TeamGrid";
import { getTeam } from "@/lib/content";

export const metadata: Metadata = {
  title: "Team",
  description: "The partners and team at ABC Capital.",
};

export default function TeamPage() {
  const people = getTeam();
  if (people.length === 0) notFound();

  return (
    <>
      <PageHero title="The people you'll work with" intro="Every sector has a partner who leads it. They take the first meeting and, if it goes well, the board seat." />
      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        <Suspense fallback={<TeamGrid people={people} withBio />}>
          <TeamExplorer people={people} />
        </Suspense>
      </section>
    </>
  );
}
