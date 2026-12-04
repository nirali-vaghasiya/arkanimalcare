// src/components/product/RelatedProducts.tsx
import Image from "next/image";
import Link from "next/link";
import type { WCProduct } from "@/types/product";

interface RelatedProductsProps {
  currentSlug: string;
  items: WCProduct[];
}

// small image+name cards from the same category — same REST call's product list, filtered client-side
export default function RelatedProducts({ currentSlug, items }: RelatedProductsProps) {
  const related = items.filter((p) => p.slug !== currentSlug).slice(0, 4);
  if (related.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1460px] px-6 py-10 md:py-14">
      <h2 className="text-xl font-semibold text-ink-dark">Related products</h2>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {related.map((p) => (
          <Link
            key={p.slug}
            href={`/product/${p.slug}/`}
            className="group flex flex-col items-center gap-3 rounded-2xl bg-bg-alt p-4 text-center transition-shadow hover:shadow-md"
          >
            <div className="relative h-24 w-full">
              {p.images[0] && (
                <Image src={p.images[0].src} alt={p.images[0].alt || p.name} fill sizes="150px" className="object-contain" />
              )}
            </div>
            <span className="text-sm font-semibold text-ink-dark group-hover:text-primary">{p.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
