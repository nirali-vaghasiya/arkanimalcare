// app/terms-of-sale/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TermsHero from "@/components/terms/TermsHero";
import TermsBody from "@/components/terms/TermsBody";
import TeamCTA from "@/components/layout/TeamCTA";
import { getTermsAcf } from "@/lib/queries/terms";

export const metadata: Metadata = {
  title: "Terms of sale | Ark Animal Care",
  description: "General Terms and Conditions of Sale for Ark Animal Care Limited (Ireland).",
};

export default async function TermsOfSalePage() {
  const acf = await getTermsAcf();
  if (!acf) notFound();

  return (
    <main>
      <TermsHero acf={acf} />
      <TermsBody acf={acf} />
      <TeamCTA />
    </main>
  );
}
