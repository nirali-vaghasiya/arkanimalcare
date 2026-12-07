// app/page.tsx
import { notFound } from "next/navigation";
import HomeHero from "@/components/home/HomeHero";
import TrustStrip from "@/components/home/TrustStrip";
import RangeSection from "@/components/home/RangeSection";
import FeaturedSection from "@/components/home/FeaturedSection";
import StoriesSection from "@/components/home/StoriesSection";
import TeamCTA from "@/components/layout/TeamCTA";
import Newsletter from "@/components/layout/Newsletter";
import { getHomeAcf } from "@/lib/queries/home";

export default async function Home() {
  const acf = await getHomeAcf();
  if (!acf) notFound();

  return (
    <main>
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
