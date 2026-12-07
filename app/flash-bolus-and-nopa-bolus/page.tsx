// app/flash-bolus-and-nopa-bolus/page.tsx
import type { Metadata } from "next";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { pageSeo } from "@/lib/seoMetadata";
import Image from "next/image";
import Link from "next/link";
import BolusInfo, { type BolusInfoData } from "@/components/product/BolusInfo";
import BolusRange from "@/components/product/BolusRange";
import GetInTouch from "@/components/product/GetInTouch";
import TeamCTA from "@/components/layout/TeamCTA";

const fallback: Metadata = {
  title: "Flash & Nopa Bolus | Ark Animal Care",
  description:
    "Dairy farmer Eoin Cleary successfully uses Flash and Nopa Bolus to maintain herd health. Flash Bolus supports udder health; Nopa Bolus supports cows after calving.",
};

export const generateMetadata = () => pageSeo("/flash-bolus-and-nopa-bolus/", fallback);

const WP = "https://arkanimalcare.getkgkrunch.com";
const HERO = `${WP}/wp-content/uploads/2026/01/Eoin-Cleary-Photo_low-1-1030x581.jpg`;
const videos = ["1D5QrAg1ZHQ", "Jo97S0mBGNg", "-05Vjin5tcg"];
const mixedDose = "Orally using a suitable bolus applicator.";

const flash: BolusInfoData = {
  id: "flash-bolus",
  name: "Flash Bolus",
  src: `${WP}/wp-content/uploads/2020/06/BolusFlashPackshot-1030x773.jpg`,
  tagline: "To support udder health",
  paragraphs: [
    "The Flash Bolus is a complementary animal feed, developed to support during problems with udder health.",
    "Weaker animals or animals that are under stress (for example around the time of calving) run an increased risk of mastitis, udder problems and reduced milk production. It is essential that the animal is kept in optimal condition. The Flash Bolus naturally boosts the udder health of the cow.",
  ],
  feeding: ["One bolus at the beginning of udder problems and increased somatic cell count", "If necessary, repeat after seven days"],
  facts: [
    { label: "Administration", text: mixedDose },
    { label: "Presentation", text: "8 x 90g boluses." },
    {
      label: "Composition",
      text: "Dicalcium phosphate, Magnesium oxide, Algae powder from marine phytoplankton (nannochloropsis gaditana), Inulin, Vitamin E and Niacin, high levels of aromatics of plant extracts (mainly garlic).",
    },
  ],
};

const nopa: BolusInfoData = {
  id: "nopa-bolus",
  name: "Nopa Bolus",
  src: `${WP}/wp-content/uploads/2020/06/BolusNopaPackshot-1030x773.jpg`,
  tagline: "To support cows after calving or when comfort is compromised",
  paragraphs: [
    "The Nopa Bolus is a complementary animal feed to support cows after calving or when comfort is compromised. Certain factors may cause stress in cows, such as a difficult calving. In this type of situation administration of the Nopa bolus is recommended. The Nopa Bolus’ unique composition supports the cow’s comfort and wellbeing.",
    "The Nopa Bolus is ideal for use after calving (in particular in heifers) and in cases of reduced general wellbeing.",
  ],
  feeding: ["One bolus every two days"],
  facts: [
    { label: "Administration", text: mixedDose },
    { label: "Presentation", text: "8 x 95g boluses." },
    { label: "Composition", text: "Magnesium phosphate, Magnesium oxide, White Willow Bark, high levels of aromatics of plant extracts." },
  ],
};

export default function FlashNopaBolusPage() {
  return (
    <main>
      <PageJsonLd uri="/flash-bolus-and-nopa-bolus/" />
      <section className="bg-warm">
        <div className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="animate-fade-up mb-4 text-sm text-muted">
            <Link href="/" className="hover:underline">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-ink-dark">Flash Bolus and Nopa Bolus</span>
          </nav>
          <span className="animate-fade-up badge-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Ark Animal Care
          </span>
          <h1 className="animate-fade-up mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-ink-dark sm:text-4xl md:text-5xl" style={{ animationDelay: "0.1s" }}>
            Flash &amp; Nopa <span className="text-primary">Bolus</span>
          </h1>
          <p className="animate-fade-up mt-4 max-w-2xl text-lg text-muted" style={{ animationDelay: "0.2s" }}>
            Dairy farmer Eoin Cleary successfully uses Flash and Nopa Bolus to maintain herd health
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1460px] px-4 pt-10 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl">
          <Image src={HERO} alt="Dairy farmer Eoin Cleary" width={1030} height={581} priority sizes="100vw" className="h-auto w-full" />
        </div>
      </section>

      <BolusInfo data={flash} />
      <BolusInfo data={nopa} flip />

      <section className="mx-auto max-w-[1460px] px-4 py-8 sm:px-6 md:py-10 lg:px-8">
        <h2 className="text-2xl font-semibold tracking-tight text-ink-dark md:text-3xl">
          Farmer <span className="text-primary">testimonials</span>
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((id) => (
            <div key={id} className="aspect-video overflow-hidden rounded-2xl border border-border bg-bg-alt">
              <iframe
                src={`https://www.youtube.com/embed/${id}?wmode=transparent&rel=0&feature=oembed&autoplay=0&loop=1&controls=1&mute=0${id === "Jo97S0mBGNg" ? `&playlist=${id}` : ""}`}
                title="Farmer testimonial"
                loading="lazy"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          ))}
        </div>
      </section>

      <BolusRange only={["Calcium Bolus", "Flash Bolus", "Nopa Bolus", "Udder-Vital Bolus"]} />

      <GetInTouch />
      <TeamCTA />
    </main>
  );
}
