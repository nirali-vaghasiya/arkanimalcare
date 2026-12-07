// app/our-team/page.tsx
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { seoToMetadata } from "@/lib/seoMetadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import TeamCard from "@/components/team/TeamCard";
import TeamCTA from "@/components/layout/TeamCTA";
import { getTeamPage } from "@/lib/queries/team";
import { clean } from "@/lib/wpLink";

const fallback: Metadata = {
  title: "Our team | Ark Animal Care",
  description: "Meet the Ark Animal Care team in Newbridge, Co. Kildare.",
};

export const generateMetadata = async () => seoToMetadata((await getTeamPage()).seo, fallback);

export default async function OurTeamPage() {
  const { acf, seo } = await getTeamPage();
  if (!acf) notFound();
  const members = acf.teamMembers ?? [];

  return (
    <main>
      <JsonLd seo={seo} />
      <section className="bg-warm">
        <div className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="animate-fade-up mb-4 text-sm text-muted">
            <Link href="/" className="hover:underline">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-ink-dark">{clean(acf.heroBreadcrumbLabel)}</span>
          </nav>
          {acf.heroEyebrow && (
            <span className="animate-fade-up badge-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {clean(acf.heroEyebrow)}
            </span>
          )}
          <h1 className="animate-fade-up mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-ink-dark sm:text-4xl md:text-5xl" style={{ animationDelay: "0.1s" }}>
            {clean(acf.heroHeadingLine1)}{" "}
            <span className="relative inline-block text-primary">
              {clean(acf.heroHeadingHighlight)}
              <svg aria-hidden viewBox="0 0 300 16" className="absolute -bottom-2 left-0 h-3 w-full text-primary/30" preserveAspectRatio="none">
                <path d="M2 10C60 2 240 2 298 10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          {clean(acf.heroHeadingDescription) && (
            <p className="animate-fade-up mt-4 max-w-xl text-base leading-7 text-muted" style={{ animationDelay: "0.2s" }}>
              {clean(acf.heroHeadingDescription)}
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m, i) => (
            <TeamCard key={`${m.memberName}-${i}`} member={m} />
          ))}
        </div>
      </section>

      <TeamCTA />
    </main>
  );
}
