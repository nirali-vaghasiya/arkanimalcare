// app/calcium-bolus/page.tsx
import type { Metadata } from "next";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { pageSeo } from "@/lib/seoMetadata";
import BolusPageShell from "@/components/product/BolusPageShell";
import type { BolusInfoData } from "@/components/product/BolusInfo";

const fallback: Metadata = {
  title: "Calcium Bolus | Ark Animal Care",
  description: "A mineral complementary feed designed to support the calcium balance of dairy cows around calving.",
};

export const generateMetadata = () => pageSeo("/calcium-bolus/", fallback);

const data: BolusInfoData = {
  id: "calcium-bolus",
  name: "Calcium Bolus",
  src: "https://arkanimalcare.getkgkrunch.com/wp-content/uploads/2025/12/Calcium_Bolus-1030x771.jpg",
  tagline: "To support calcium balance",
  paragraphs: [
    "The Calcin Bolus is a mineral complementary feed designed to support the calcium balance of dairy cows.",
    "Cows can develop a disrupted calcium balance around calving. The Calcin Bolus has a unique composition, with high levels of calcium, magnesium and phosphorus that are easily absorbed. The Calcin Bolus provides the cow with calcium, to increase calcium levels. The bolus also contains prebiotics, which have a positive effect on the gut health and the rumen flora of cows. Moreover, the prebiotics have a positive effect on the rate at which these minerals are absorbed.",
  ],
  feeding: ["2 boluses 12 to 24 hours before calving", "2 boluses immediately after calving"],
  facts: [
    { label: "Administration", text: "Orally, using a suitable bolus applicator." },
    { label: "Presentation", text: "8 x 95g boluses." },
    { label: "Composition", text: "Dicalcium phosphate, Magnesium phosphate, calcium carbonate, chicory inulin." },
  ],
};

export default function CalciumBolusPage() {
  return (
    <>
      <PageJsonLd uri="/calcium-bolus/" />
      <BolusPageShell data={data} exclude="Calcium Bolus" />
    </>
  );
}
