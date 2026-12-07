// app/page.tsx
import { notFound } from "next/navigation";
import HomeHero from "@/components/home/HomeHero";
import TrustStrip from "@/components/home/TrustStrip";
import RangeSection from "@/components/home/RangeSection";
import FeaturedSection from "@/components/home/FeaturedSection";
import StoriesSection from "@/components/home/StoriesSection";
import TeamCTA from "@/components/layout/TeamCTA";
import Newsletter from "@/components/layout/Newsletter";
import { pageSeo } from "@/lib/seoMetadata";
import { getSeo } from "@/lib/queries/seo";
import JsonLd from "@/components/seo/JsonLd";
import { getHomeAcf } from "@/lib/queries/home";

export const generateMetadata = () =>
  pageSeo("/", {
    title: "Ark Animal Care",
    description: "Practical animal care since 1987. Nutrition, health and farm hygiene products from Ark Animal Care, Ireland.",
  });

export default async function Home() {
  const [acf, seo] = await Promise.all([getHomeAcf(), getSeo("page", "/")]);
  if (!acf) notFound();

  return (
    <main>
      <JsonLd seo={seo} />
      <HomeHero acf={acf} />
      <TrustStrip items={acf.trustItems} />
      <RangeSection acf={acf} />
      <FeaturedSection acf={acf} />
      <StoriesSection acf={acf} />
      <TeamCTA />
      <Newsletter
        icon={acf.keepInTouchIcon}
        title={acf.keepInTouchTitle}
        description={acf.keepInTouchDescription}
        link={acf.keepInTouchLink}
      />
    </main>
  );
}
