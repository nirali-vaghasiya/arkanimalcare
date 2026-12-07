// app/not-found.tsx
import type { Metadata } from "next";
import Link from "next/link";
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import ArrowIcon from "@/components/ui/ArrowIcon";
import TeamCTA from "@/components/layout/TeamCTA";

export const metadata: Metadata = {
  title: "Page not found | Ark Animal Care",
};

const btn = "btn-shine group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors";

export default function NotFound() {
  return (
    <main>
      <ProductsPageHero
        breadcrumbLabel="Page not found"
        eyebrow="Page not found"
        heading="Let’s get you"
        highlight="back on track."
        text="We couldn’t find that page. Explore our products or contact the Ark team for help."
      />
      <section className="mx-auto flex max-w-[1460px] flex-wrap gap-3 px-6 py-10 md:py-14">
        <Link href="/our-products_en/" className={`${btn} bg-primary text-white hover:bg-primary-alt`}>
          Explore our products
          <ArrowIcon />
        </Link>
        <Link href="/contact-us/" className={`${btn} border border-border bg-white text-ink-dark hover:bg-bg-alt`}>
          Contact the team
        </Link>
      </section>
      <TeamCTA />
    </main>
  );
}
