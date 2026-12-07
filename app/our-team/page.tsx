// app/our-team/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import TeamMemberCard from "@/components/team/TeamMemberCard";
import TeamCTA from "@/components/layout/TeamCTA";
import { getTeamPage } from "@/lib/queries/team";

export const metadata: Metadata = {
  title: "Our Team | Ark Animal Care",
  description: "Meet the people behind Ark Animal Care.",
};

export default async function OurTeamPage() {
  const members = await getTeamPage();
  if (members.length === 0) notFound();

  return (
    <main>
      <ProductsPageHero
        breadcrumbLabel="Our team"
        eyebrow="Our team"
        heading="The people behind"
        highlight="Ark."
        text="Real people with real farm experience, ready to help."
      />
      <section className="mx-auto grid max-w-[1460px] gap-5 px-6 py-10 sm:grid-cols-2 md:py-14 lg:grid-cols-3">
        {members.map((m, i) => (
          <TeamMemberCard key={m.name} member={m} index={i} />
        ))}
      </section>
      <TeamCTA
        eyebrow="Talk to the Ark team"
        heading="A real person when you need advice."
        text="Questions about our range? We're here to help."
      />
    </main>
  );
}
