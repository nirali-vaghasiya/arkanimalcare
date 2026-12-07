import type { Metadata } from "next";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { pageSeo } from "@/lib/seoMetadata";
import Image from "next/image";
import Link from "next/link";
import BolusRange from "@/components/product/BolusRange";
import GetInTouch from "@/components/product/GetInTouch";
import TeamCTA from "@/components/layout/TeamCTA";
import ArrowIcon from "@/components/ui/ArrowIcon";
import TemplateVideo from "@/components/product/template/TemplateVideo";

const fallback: Metadata = {
  title: "Udder-Vital Bolus | Ark Animal Care",
  description:
    "A complementary animal feed that supports the animal's udder vitality and general resistance. Slow-release bolus over approximately seven days.",
};

export const generateMetadata = () => pageSeo("/udder-vital-bolus/", fallback);

const WP = "https://arkanimalcare.getkgkrunch.com";
const BANNER = `${WP}/wp-content/uploads/2025/12/Web_banner-01_LOW-1500x563.jpg`;

const feeding = [
  "Give one bolus at the beginning of increased cell count",
  "Give one bolus 10 to 14 days before the dry period",
  "Give one bolus immediately after calving",
];

const facts = [
  { label: "Administration", text: "Orally using a suitable bolus applicator." },
  { label: "Presentation", text: "8 x 95g boluses." },
  {
    label: "Composition",
    text: "Dicalcium phosphate, Magnesium oxide, Algae powder from marine phytoplankton (nannochloropsis gaditana), Inulin, Vitamin E and Niacin, high levels of aromatics of plant extracts (mainly garlic).",
  },
];

export default function UdderVitalBolusPage() {
  return (
    <main>
      <PageJsonLd uri="/udder-vital-bolus/" />
      {/* Hero */}
      <section className="bg-warm">
        <div className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="animate-fade-up mb-4 text-sm text-muted">
            <Link href="/" className="hover:underline">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/brand/bolus-range/" className="hover:underline">Bolus range</Link>
            <span className="mx-2">/</span>
            <span className="text-ink-dark">Udder-Vital Bolus</span>
          </nav>
          <span className="animate-fade-up badge-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Ark Animal Care
          </span>
          <h1 className="animate-fade-up mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-ink-dark sm:text-4xl md:text-5xl" style={{ animationDelay: "0.1s" }}>
            Udder-Vital{" "}
            <span className="relative inline-block text-primary">
              Bolus
              <svg aria-hidden viewBox="0 0 300 16" className="absolute -bottom-2 left-0 h-3 w-full text-primary/30" preserveAspectRatio="none">
                <path d="M2 10C60 2 240 2 298 10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
        </div>
      </section>

      {/* Product */}
      <section className="mx-auto max-w-[1460px] px-4 pt-10 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl">
          <Image src={BANNER} alt="Udder-Vital Bolus" width={1500} height={563} priority sizes="100vw" className="h-auto w-full" />
        </div>
      </section>

      <section className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_2fr] lg:gap-12">
          <div className="lg:sticky lg:top-40">
            <TemplateVideo url="https://www.youtube.com/watch?v=2HFsGss7jUo" title="Udder-Vital Bolus video" />
          </div>

          <div className="min-w-0">
            <h2 className="text-2xl font-semibold tracking-tight text-ink-dark md:text-3xl">Udder-Vital Bolus</h2>
            <div className="mt-4 grid gap-4 leading-7 text-muted">
              <p>
                The Udder-Vital Bolus is a complementary animal feed that supports the animal&rsquo;s udder vitality and
                general resistance.
              </p>
              <p>
                It can be used for animals with somatic cell count problems and during the transition period. The bolus
                delivers minerals, vitamins, trace elements and supplements that support the cow&rsquo;s immune system and
                udder tissue integrity, which can help to support animals with udder problems such as mastitis or high
                somatic cell counts. Good resistance will prevent many problems. The Udder-Vital Bolus is a slow-release
                bolus over a period of approximately seven days.
              </p>
            </div>

            <div className="mt-6 rounded-2xl bg-warm p-6 sm:p-8">
              <h3 className="text-lg font-bold text-ink-dark">Feeding advice</h3>
              <ul className="mt-3 grid gap-2.5">
                {feeding.map((f) => (
                  <li key={f} className="flex gap-3 leading-7 text-muted">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <dl className="mt-6 grid gap-3">
              {facts.map((f) => (
                <div key={f.label} className="rounded-2xl border border-border bg-white p-5">
                  <dt className="text-xs font-semibold tracking-wider text-primary uppercase">{f.label}</dt>
                  <dd className="mt-1.5 leading-7 text-muted">{f.text}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/find-your-nearest-stockist"
                className="btn-shine group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-alt"
              >
                Find your nearest stockist
                <ArrowIcon />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-white px-6 text-sm font-semibold text-ink-dark transition-colors hover:border-primary hover:text-primary"
              >
                Ask the team
              </Link>
            </div>
          </div>
        </div>

      </section>

      {/* Related bolus range */}
      <BolusRange only={["Calcium Bolus", "Nopa Bolus", "Flash Bolus", "Udder-Vital Bolus"]} />

      <GetInTouch />
      <TeamCTA />
    </main>
  );
}
