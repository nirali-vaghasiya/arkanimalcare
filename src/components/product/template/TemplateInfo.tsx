// src/components/product/template/TemplateInfo.tsx
import Image from "next/image";
import type { ProductTemplate } from "@/types/productTemplate";

// "Product information" text (admin HTML) with the optional infographic under it
export default function TemplateInfo({ template: t }: { template: ProductTemplate }) {
  if (!t.infoHtml && !t.infoImage) return null;
  return (
    <section id="product-information" className="mx-auto max-w-[1460px] scroll-mt-28 px-6 py-10 md:py-14">
      {t.infoHeading && <h2 className="max-w-3xl text-2xl font-semibold tracking-tight text-ink-dark uppercase md:text-3xl">{t.infoHeading}</h2>}
      {t.infoSubtitle && <p className="mt-2 text-xs font-bold tracking-widest text-primary uppercase">{t.infoSubtitle}</p>}
      {t.infoHtml && (
        <div className="prose prose-sm mt-6 max-w-none text-ink md:columns-2 md:gap-10" dangerouslySetInnerHTML={{ __html: t.infoHtml }} />
      )}
      {t.infoImage && (
        <Image
          src={t.infoImage.src}
          alt={t.infoImage.alt}
          width={1600}
          height={600}
          sizes="(min-width: 1460px) 1400px, 100vw"
          className="mx-auto mt-10 h-auto w-full max-w-5xl"
        />
      )}
    </section>
  );
}
