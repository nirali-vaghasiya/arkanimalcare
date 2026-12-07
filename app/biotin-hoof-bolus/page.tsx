// app/biotin-hoof-bolus/page.tsx
import type { Metadata } from "next";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { pageSeo } from "@/lib/seoMetadata";
import BolusPageShell from "@/components/product/BolusPageShell";
import type { BolusInfoData } from "@/components/product/BolusInfo";

const fallback: Metadata = {
  title: "Biotin-Hoof Bolus | Ark Animal Care",
  description: "Biotin supplement bolus to support hoof health, sole ulcers and white-line defects in cattle.",
};

export const generateMetadata = () => pageSeo("/biotin-hoof-bolus/", fallback);

const data: BolusInfoData = {
  id: "biotin-hoof-bolus",
  name: "Biotin-Hoof Bolus",
  src: "https://arkanimalcare.getkgkrunch.com/wp-content/uploads/2020/06/BolusBiotinHoofPackshot-1030x773.jpg",
  tagline: "To support hoof health",
  paragraphs: [
    "The positive effect of biotin on various hoof disorders has been shown by a wide variety of research. Biotin is a very useful supplement for animals that suffer from sole ulcers, white-line defects and hoof health issues.",
    "Biotin has a positive effect on the fatty acid metabolism of the cow and on the production of keratin, both of which are necessary for optimal hoof hardness.",
  ],
  feeding: ["1 bolus every 8 weeks"],
  facts: [
    { label: "Administration", text: "Orally using a suitable bolus applicator." },
    { label: "Presentation", text: "8 x 90g boluses." },
    { label: "Composition", text: "Dicalcium phosphate, Magnesium oxide, Biotin, Zinc Oxide." },
  ],
};

export default function BiotinHoofBolusPage() {
  return (
    <>
      <PageJsonLd uri="/biotin-hoof-bolus/" />
      <BolusPageShell data={data} exclude="Biotin-Hoof Bolus" />
    </>
  );
}
