// app/christmas-opening-hours/page.tsx
import type { Metadata } from "next";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { pageSeo } from "@/lib/seoMetadata";
import { notFound } from "next/navigation";
import ChristmasHero from "@/components/christmas/ChristmasHero";
import ChristmasNotice from "@/components/christmas/ChristmasNotice";
import TeamCTA from "@/components/layout/TeamCTA";
import { getChristmasAcf } from "@/lib/queries/christmas";

const fallback: Metadata = {
  title: "Christmas Opening Hours | Ark Animal Care",
  description: "Ark Animal Care Christmas opening hours.",
};

export const generateMetadata = () => pageSeo("/christmas-opening-hours/", fallback);

export default async function ChristmasOpeningHoursPage() {
  const acf = await getChristmasAcf();
  if (!acf) notFound();

  return (
    <main>
      <PageJsonLd uri="/christmas-opening-hours/" />
      <ChristmasHero acf={acf} />
      <ChristmasNotice image={acf.noticeImage} />
      <TeamCTA />
    </main>
  );
}
