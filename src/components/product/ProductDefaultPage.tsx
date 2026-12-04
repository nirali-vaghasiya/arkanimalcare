// src/components/product/ProductDefaultPage.tsx
import Image from "next/image";
import Link from "next/link";
import RelatedProducts from "@/components/product/RelatedProducts";
import TeamCTA from "@/components/layout/TeamCTA";
import type { WCProduct } from "@/types/product";

// single product layout, matching /product/aminofeed/ — image, title, categories, description
export default function ProductDefaultPage({ product, related }: { product: WCProduct; related: WCProduct[] }) {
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

          <Link
            href="/find-your-nearest-stockist/"
            className="btn-shine mt-6 inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-alt"
          >
            Find a stockist
          </Link>
        </div>
      </section>

      {product.description && (
        <section className="mx-auto max-w-[1460px] px-6 py-10 md:py-14">
          <h2 className="text-xl font-semibold text-ink-dark">Description</h2>
          <article
            className="prose prose-sm mt-4 max-w-none text-ink [&_a]:text-primary"
            dangerouslySetInnerHTML={{ __html: product.description }}
          />
        </section>
      )}

      <TeamCTA
        eyebrow="Talk to the Ark team"
        heading="A real person when you need advice."
        text={`Speak to Ark Animal Care about ${product.name} or finding your nearest stockist.`}
      />

      <RelatedProducts currentSlug={product.slug} items={related} />
    </main>
  );
}
