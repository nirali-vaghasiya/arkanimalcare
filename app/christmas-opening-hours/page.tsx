// app/christmas-opening-hours/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ChristmasHero from "@/components/christmas/ChristmasHero";
import ChristmasNotice from "@/components/christmas/ChristmasNotice";
import TeamCTA from "@/components/layout/TeamCTA";
import { getChristmasAcf } from "@/lib/queries/christmas";

export const metadata: Metadata = {
  title: "Christmas Opening Hours | Ark Animal Care",
  description: "Ark Animal Care Christmas opening hours.",
};

export default async function ChristmasOpeningHoursPage() {
  const acf = await getChristmasAcf();
  if (!acf) notFound();

  return (
    <main>
      <ChristmasHero acf={acf} />
      <ChristmasNotice image={acf.noticeImage} />
      <TeamCTA />
    </main>
  );
}
