// app/terms-of-sale/page.tsx
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { seoToMetadata } from "@/lib/seoMetadata";
import { notFound } from "next/navigation";
import TermsHero from "@/components/terms/TermsHero";
import TermsBody from "@/components/terms/TermsBody";
import TeamCTA from "@/components/layout/TeamCTA";
import { getTermsPage } from "@/lib/queries/terms";

const fallback: Metadata = {
  title: "Terms of sale | Ark Animal Care",
  description: "General Terms and Conditions of Sale for Ark Animal Care Limited (Ireland).",
};

export const generateMetadata = async () => seoToMetadata((await getTermsPage()).seo, fallback);

export default async function TermsOfSalePage() {
  const { acf, seo } = await getTermsPage();
  if (!acf) notFound();

  return (
    <main>
      <JsonLd seo={seo} />
      <TermsHero acf={acf} />
      <TermsBody acf={acf} />
      <TeamCTA />
    </main>
  );
}
