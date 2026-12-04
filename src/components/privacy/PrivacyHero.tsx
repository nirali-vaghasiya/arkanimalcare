// src/components/privacy/PrivacyHero.tsx
import Link from "next/link";
import { clean } from "@/lib/wpLink";
import type { PrivacyAcf } from "@/types/privacy";

export default function PrivacyHero({ acf }: { acf: PrivacyAcf }) {
  return (
    <section className="bg-warm">
      <div className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <nav aria-label="Breadcrumb" className="animate-fade-up mb-4 text-sm text-muted">
          <span className="text-ink-dark">{clean(acf.heroBreadcrumbLabel)}</span>
        </nav>
        <span className="animate-fade-up badge-eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {clean(acf.heroEyebrow)}
        </span>
        <h1 className="animate-fade-up mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-ink-dark sm:text-4xl md:text-5xl" style={{ animationDelay: "0.1s" }}>
          {clean(acf.heroHeadingLine1)}{" "}
          <span className="relative inline-block text-primary">
            {clean(acf.heroHeadingHighlight)}
            <svg aria-hidden viewBox="0 0 300 16" className="absolute -bottom-2 left-0 h-3 w-full text-primary/30" preserveAspectRatio="none">
              <path d="M2 10C60 2 240 2 298 10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
            </svg>
          </span>
        </h1>
        <p className="animate-fade-up mt-4 max-w-xl text-base leading-7 text-muted" style={{ animationDelay: "0.2s" }}>
          {clean(acf.heroText)}
        </p>
      </div>
    </section>
  );
}
