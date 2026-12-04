import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TeamCTA from "@/components/layout/TeamCTA";

export const metadata: Metadata = {
  title: "Christmas Opening Hours | Ark Animal Care",
  description: "Ark Animal Care Christmas opening hours.",
};

const WP = "https://arkanimalcare.getkgkrunch.com";

export default function ChristmasOpeningHoursPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-warm">
        <div className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="animate-fade-up mb-4 text-sm text-muted">
            <Link href="/" className="hover:underline">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-ink-dark">Ark Animal Care</span>
          </nav>
          <span className="animate-fade-up badge-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Ark Animal Care
          </span>
          <h1 className="animate-fade-up mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-ink-dark sm:text-4xl md:text-5xl" style={{ animationDelay: "0.1s" }}>
            Christmas{" "}
            <span className="relative inline-block text-primary">
              Opening Hours
              <svg aria-hidden viewBox="0 0 300 16" className="absolute -bottom-2 left-0 h-3 w-full text-primary/30" preserveAspectRatio="none">
                <path d="M2 10C60 2 240 2 298 10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
        </div>
      </section>

      {/* Notice (the hours are part of the image, as on the live page) */}
      <section className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-border bg-white shadow-xl shadow-ink/5">
          <Image
            src={`${WP}/wp-content/uploads/2021/12/ARK-animal-1030x1030.jpg`}
            alt="Season's Greetings from Ark Animal Care. Christmas opening hours: 24.12.21 until 29.12.21 closed; 30.12.21 and 31.12.21 10am to 3pm; 03.01 Monday closed; 04.01 Tuesday re-open."
            width={1030}
            height={1030}
            priority
            sizes="(min-width: 768px) 672px, 100vw"
            className="h-auto w-full"
          />
        </div>
      </section>

      <TeamCTA />
    </main>
  );
}
