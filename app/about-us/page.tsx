// app/about-us/page.tsx
import type { Metadata } from "next";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { pageSeo } from "@/lib/seoMetadata";
import { notFound } from "next/navigation";
import AboutHero from "@/components/about/AboutHero";
import WhoWeAre from "@/components/about/WhoWeAre";
import TrustStrip from "@/components/home/TrustStrip";
import TeamCTA from "@/components/layout/TeamCTA";
import { getAboutAcf } from "@/lib/queries/about";

const fallback: Metadata = {
  title: "Our story | Ark Animal Care",
  description: "Farm animal care, rooted in County Kildare since 1987.",
};

export const generateMetadata = () => pageSeo("/about-us/", fallback);

export default async function AboutPage() {
  const acf = await getAboutAcf();
  if (!acf) notFound();

  return (
    <main>
      <PageJsonLd uri="/about-us/" />
      <AboutHero acf={acf} />
      <TrustStrip items={acf.trustItems} />
      <WhoWeAre acf={acf} />
      <TeamCTA />
    </main>
  );
}
