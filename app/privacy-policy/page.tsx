// app/privacy-policy/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PrivacyHero from "@/components/privacy/PrivacyHero";
import PrivacyBody from "@/components/privacy/PrivacyBody";
import TeamCTA from "@/components/layout/TeamCTA";
import { getPrivacyAcf } from "@/lib/queries/privacy";

export const metadata: Metadata = {
  title: "Privacy policy | Ark Animal Care",
  description: "How Ark Animal Care Ltd collects, uses and protects the personal data you give us.",
};

export default async function PrivacyPolicyPage() {
  const acf = await getPrivacyAcf();
  if (!acf) notFound();

  return (
    <main>
      <PrivacyHero acf={acf} />
      <PrivacyBody acf={acf} />
      <TeamCTA />
    </main>
  );
}
