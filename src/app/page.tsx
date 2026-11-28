import { CTA } from "@/components/home/CTA";
import { Companies } from "@/components/home/Companies";
import { Hero } from "@/components/home/Hero";
import { InsightsPreview } from "@/components/home/InsightsPreview";
import { SectorGrid } from "@/components/home/SectorGrid";
import { Thesis } from "@/components/home/Thesis";

export default function Home() {
  return (
    <>
      <Hero />
      <Thesis />
      <SectorGrid />
      <Companies />
      <InsightsPreview />
      <CTA />
    </>
  );
}
