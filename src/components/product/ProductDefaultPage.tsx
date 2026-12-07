// src/components/product/ProductDefaultPage.tsx
import Image from "next/image";
import Link from "next/link";
import RelatedProducts from "@/components/product/RelatedProducts";
import ProductTabs from "@/components/product/ProductTabs";
import TeamCTA from "@/components/layout/TeamCTA";
import type { ProductDocuments, WCProduct } from "@/types/product";

// WP has an [av_button] shortcode in the short description of only these products; the REST API strips it,
// so the button is re-added here. Add a slug when a new product gets the button in WP.
const STOCKIST_BUTTON_SLUGS = [
  "respimin",
  "flash-bolus",
  "keno-cox-2",
  "ark-quatro-detection-kit",
  "ark-colostart-for-calves",
  "ark-first-start-for-lambs",
  "ark-colostart-for-lambs",
];

// single product layout, matching /product/aminofeed/ — image, title, categories, description
export default function ProductDefaultPage({
  product,
  related,
  documents,
}: {
  product: WCProduct;
  related: WCProduct[];
  documents?: ProductDocuments | null;
}) {
  return (
    <main>
      <section className="mx-auto grid max-w-[1460px] gap-10 px-6 py-10 md:grid-cols-2 md:py-14">
        <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-bg-alt sm:h-96">
          {product.images[0] && (
            <Image
              src={product.images[0].src}
              alt={product.images[0].alt || product.name}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain p-8"
              priority
            />
          )}
        </div>

        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted">
            <Link href="/our-products_en/" className="hover:text-primary">
              Our Products
            </Link>
          </nav>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-dark md:text-4xl">{product.name}</h1>

          {product.categories.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {product.categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/product-category/${c.slug}/`}
                  className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary hover:bg-primary/20"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          )}

          {product.short_description && (
            <div
              className="prose prose-sm mt-5 max-w-none text-ink"
              dangerouslySetInnerHTML={{ __html: product.short_description }}
            />
          )}

          {documents && documents.sections.length > 0 && (
            <div className="mt-6">
              {documents.title && <h3 className="text-lg font-semibold text-ink-dark">{documents.title}</h3>}
              {documents.sections.map((s, i) => (
                <div key={i} className="mt-3 overflow-hidden rounded-xl border border-ink/10 bg-white">
                  {s.name && <p className="border-b border-ink/10 bg-bg-alt px-4 py-2 text-sm font-semibold text-ink-dark">{s.name}</p>}
                  <ul className="divide-y divide-ink/10">
                    {s.documents.map((d) => (
                      <li key={d.url}>
                        <a
                          href={d.url.replace(/^https?:\/\/[^/]+(?=\/wp-content\/uploads\/)/, "")}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-ink-dark transition-colors hover:text-primary"
                        >
                          <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-primary" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                            <path d="M14 3v5h5M9 13h6M9 17h6" />
                          </svg>
                          {d.label || "Download"}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {STOCKIST_BUTTON_SLUGS.includes(product.slug) && (
            <Link
              href="/stockists/"
              className="btn-shine mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-white transition-colors hover:bg-primary-alt"
            >
              <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
              </svg>
              Find stockists in your area
            </Link>
          )}
        </div>
      </section>

      {product.description && <ProductTabs description={product.description} />}

      <RelatedProducts currentSlug={product.slug} items={related} />

      <TeamCTA
        eyebrow="Talk to the Ark team"
        heading="A real person when you need advice."
        text={`Speak to Ark Animal Care about ${product.name} or finding your nearest stockist.`}
      />
    </main>
  );
}
