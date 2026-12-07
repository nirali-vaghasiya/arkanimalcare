// app/terms-of-sale/page.tsx
import type { Metadata } from "next";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { pageSeo } from "@/lib/seoMetadata";
import { notFound } from "next/navigation";
import TermsHero from "@/components/terms/TermsHero";
import TermsBody from "@/components/terms/TermsBody";
import TeamCTA from "@/components/layout/TeamCTA";
import { getTermsAcf } from "@/lib/queries/terms";

const fallback: Metadata = {
  title: "Terms of sale | Ark Animal Care",
  description: "General Terms and Conditions of Sale for Ark Animal Care Limited (Ireland).",
};

export const generateMetadata = () => pageSeo("/terms-of-sale/", fallback);

export default async function TermsOfSalePage() {
  const acf = await getTermsAcf();
  if (!acf) notFound();

  return (
    <main>
      <PageJsonLd uri="/terms-of-sale/" />
      <TermsHero acf={acf} />
      <TermsBody acf={acf} />
      <TeamCTA />
    </main>
  );
}
