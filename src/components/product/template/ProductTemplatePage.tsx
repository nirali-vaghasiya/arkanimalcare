// src/components/product/template/ProductTemplatePage.tsx
import Link from "next/link";
import TeamCTA from "@/components/layout/TeamCTA";
import RelatedProducts from "@/components/product/RelatedProducts";
import TemplateHero from "@/components/product/template/TemplateHero";
import TemplateInfo from "@/components/product/template/TemplateInfo";
import TemplateTestimonials from "@/components/product/template/TemplateTestimonials";
import TemplateTechnical from "@/components/product/template/TemplateTechnical";
import TemplateProtocol from "@/components/product/template/TemplateProtocol";
import type { WCProduct } from "@/types/product";
import type { ProductTemplate } from "@/types/productTemplate";

// shown when the admin ticks "Ark Product Page Template" on the product; same order as the live WP page
export default function ProductTemplatePage({ product, related, template }: { product: WCProduct; related: WCProduct[]; template: ProductTemplate }) {
  return (
    <main>
      <TemplateHero product={product} template={template} />
      <TemplateInfo template={template} />
      <TemplateTestimonials template={template} />
      <TemplateTechnical template={template} />
      <TemplateProtocol template={template} />
      <div id="meet-the-team" className="scroll-mt-28">
        <TeamCTA eyebrow="Meet the team" heading="A real person when you need advice." text={`Speak to Ark Animal Care about ${product.name} or finding your nearest stockist.`} />
      </div>
      <section className="mx-auto flex max-w-[1460px] items-center justify-between gap-4 px-6 py-6">
        <div>
          <h2 className="text-xl font-semibold text-ink-dark">Find it near you.</h2>
          <p className="mt-1 text-xs font-bold tracking-widest text-primary uppercase">Stockists across Ireland</p>
        </div>
        <Link href="/find-your-nearest-stockist/" className="btn-shine inline-flex h-11 shrink-0 items-center rounded-full bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-alt">
          Find a stockist
        </Link>
      </section>
      <RelatedProducts currentSlug={product.slug} items={related} />
    </main>
  );
}
