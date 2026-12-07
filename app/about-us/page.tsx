// app/about-us/page.tsx
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { seoToMetadata } from "@/lib/seoMetadata";
import { notFound } from "next/navigation";
import AboutHero from "@/components/about/AboutHero";
import WhoWeAre from "@/components/about/WhoWeAre";
import TrustStrip from "@/components/home/TrustStrip";
import TeamCTA from "@/components/layout/TeamCTA";
import { getAboutPage } from "@/lib/queries/about";

const fallback: Metadata = {
  title: "Our story | Ark Animal Care",
  description: "Farm animal care, rooted in County Kildare since 1987.",
};

export const generateMetadata = async () => seoToMetadata((await getAboutPage()).seo, fallback);

export default async function AboutPage() {
  const { acf, seo } = await getAboutPage();
  if (!acf) notFound();

  return (
    <main>
      <JsonLd seo={seo} />
      <AboutHero acf={acf} />
      <TrustStrip items={acf.trustItems} />
      <WhoWeAre acf={acf} />
      <TeamCTA />
    </main>
  );
}
