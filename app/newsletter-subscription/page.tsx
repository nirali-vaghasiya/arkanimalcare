// app/newsletter-subscription/page.tsx
import type { Metadata } from "next";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { pageSeo } from "@/lib/seoMetadata";
import Link from "next/link";
import TeamCTA from "@/components/layout/TeamCTA";
import NewsletterForm from "@/components/newsletter/NewsletterForm";

const fallback: Metadata = {
  title: "Keep in touch | Ark Animal Care",
  description: "Sign up for product news and updates from the Ark team.",
};

export const generateMetadata = () => pageSeo("/newsletter-subscription/", fallback);

export default function NewsletterPage() {
  return (
    <main>
      <PageJsonLd uri="/newsletter-subscription/" />
      {/* Hero */}
      <section className="bg-warm">
        <div className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="animate-fade-up mb-4 text-sm text-muted">
            <Link href="/" className="hover:underline">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-ink-dark">Ark news and updates</span>
          </nav>
          <span className="animate-fade-up badge-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Ark news and updates
          </span>
          <h1 className="animate-fade-up mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-ink-dark sm:text-4xl md:text-5xl" style={{ animationDelay: "0.1s" }}>
            Keep in{" "}
            <span className="relative inline-block text-primary">
              touch.
              <svg aria-hidden viewBox="0 0 300 16" className="absolute -bottom-2 left-0 h-3 w-full text-primary/30" preserveAspectRatio="none">
                <path d="M2 10C60 2 240 2 298 10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="animate-fade-up mt-4 max-w-xl text-base leading-7 text-muted" style={{ animationDelay: "0.2s" }}>
            Sign up for product news and updates from the Ark team.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-white p-6 shadow-xl shadow-ink/5 sm:p-8 md:p-10">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Subscribe to our newsletter</h2>
          <p className="mt-2 mb-7 text-muted">
            <span className="text-primary">*</span> indicates required
          </p>
          <NewsletterForm />
        </div>
      </section>

      <TeamCTA />
    </main>
  );
}
