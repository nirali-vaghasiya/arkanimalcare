// app/christmas-opening-hours/page.tsx
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { seoToMetadata } from "@/lib/seoMetadata";
import { notFound } from "next/navigation";
import ChristmasHero from "@/components/christmas/ChristmasHero";
import ChristmasNotice from "@/components/christmas/ChristmasNotice";
import TeamCTA from "@/components/layout/TeamCTA";
import { getChristmasPage } from "@/lib/queries/christmas";

const fallback: Metadata = {
  title: "Christmas Opening Hours | Ark Animal Care",
  description: "Ark Animal Care Christmas opening hours.",
};

export const generateMetadata = async () => seoToMetadata((await getChristmasPage()).seo, fallback);

export default async function ChristmasOpeningHoursPage() {
  const { acf, seo } = await getChristmasPage();
  if (!acf) notFound();

  return (
    <main>
      <JsonLd seo={seo} />
      <ChristmasHero acf={acf} />
      <ChristmasNotice image={acf.noticeImage} />
      <TeamCTA />
    </main>
  );
}
