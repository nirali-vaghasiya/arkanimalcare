// app/privacy-policy/page.tsx
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { seoToMetadata } from "@/lib/seoMetadata";
import { notFound } from "next/navigation";
import PrivacyHero from "@/components/privacy/PrivacyHero";
import PrivacyBody from "@/components/privacy/PrivacyBody";
import TeamCTA from "@/components/layout/TeamCTA";
import { getPrivacyPage } from "@/lib/queries/privacy";

const fallback: Metadata = {
  title: "Privacy policy | Ark Animal Care",
  description: "How Ark Animal Care Ltd collects, uses and protects the personal data you give us.",
};

export const generateMetadata = async () => seoToMetadata((await getPrivacyPage()).seo, fallback);

export default async function PrivacyPolicyPage() {
  const { acf, seo } = await getPrivacyPage();
  if (!acf) notFound();

  return (
    <main>
      <JsonLd seo={seo} />
      <PrivacyHero acf={acf} />
      <PrivacyBody acf={acf} />
      <TeamCTA />
    </main>
  );
}
