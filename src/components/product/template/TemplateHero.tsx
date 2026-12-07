// src/components/product/template/TemplateHero.tsx
import Image from "next/image";
import Link from "next/link";
import type { WCProduct } from "@/types/product";
import type { ProductTemplate } from "@/types/productTemplate";

interface TemplateHeroProps {
  product: WCProduct;
  template: ProductTemplate;
}

const NAV = [
  ["Product information", "#product-information"],
  ["Farmer stories", "#farmer-stories"],
  ["Technical information", "#technical-information"],
  ["Meet the team", "#meet-the-team"],
] as const;

// top block: image left, subtitle + intro + benefits + pack + buttons right, then the anchor tab bar
export default function TemplateHero({ product, template: t }: TemplateHeroProps) {
  const image = product.images[0];
  return (
    <>
      <section className="mx-auto grid max-w-[1460px] gap-10 px-6 py-10 md:grid-cols-2 md:py-14">
        <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-border bg-white sm:h-[420px]">
          {image && (
            <Image src={image.src} alt={image.alt || product.name} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-contain p-8" />
          )}
        </div>

        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-ink-dark md:text-4xl">{product.name}</h1>
          {t.subtitle && <p className="mt-3 text-xs font-bold tracking-widest text-primary uppercase">{t.subtitle}</p>}
          {t.intro && <p className="mt-4 leading-7 text-muted">{t.intro}</p>}

          {t.benefits.length > 0 && (
            <ul className="mt-5 space-y-2 rounded-xl border border-border bg-white p-5 text-sm text-ink">
              {t.benefits.map((b) => (
                <li key={b} className="flex gap-3">
                  <span aria-hidden className="font-bold text-primary">✓</span>
                  {b}
                </li>
              ))}
            </ul>
          )}

          {t.pack && (
            <p className="mt-4 rounded-lg bg-warm px-4 py-3 text-sm text-ink">
              <strong className="mr-3 text-ink-dark">Pack size</strong>
              {t.pack}
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/find-your-nearest-stockist/" className="btn-shine inline-flex h-12 items-center rounded-full bg-primary px-6 text-sm font-semibold text-white hover:bg-primary-alt">
              Find a stockist
            </Link>
            <Link href="/contact-us/" className="inline-flex h-12 items-center rounded-full border border-border bg-white px-6 text-sm font-semibold text-ink-dark hover:border-primary/40">
              Ask our team
            </Link>
          </div>
        </div>
      </section>

      <nav aria-label="Product sections" className="mx-auto max-w-[1460px] px-6">
        <ul className="grid grid-cols-2 overflow-hidden rounded-xl bg-dark text-center text-sm font-semibold text-white md:grid-cols-4">
          {NAV.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="block px-4 py-4 transition-colors hover:bg-primary">{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
