// src/components/home/FeaturedSection.tsx
import Link from "next/link";
import ProductCard from "@/components/shop/ProductCard";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { clean, excerpt, wpPath } from "@/lib/wpLink";
import type { HomeAcf } from "@/types/home";

export default function FeaturedSection({ acf }: { acf: HomeAcf }) {
  const link = acf.featuredLinkLabel;

  return (
    <section className="bg-white py-10 md:py-12">
      <div className="mx-auto max-w-[1460px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="badge-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {clean(acf.featuredEyebrow)}
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">{clean(acf.featuredHeading)}</h2>
          </div>
          {link && (
            <Link href={wpPath(link.url, "/brand/bolus-range/")} className="group inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
              {link.title}
              <ArrowIcon />
            </Link>
          )}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {acf.featuredProduct?.nodes.map((p, i) => (
            p.image && (
              <ProductCard
                key={p.slug}
                index={i}
                name={p.name}
                text={excerpt(p.shortDescription)}
                cta={`Discover ${p.name}`}
                href={wpPath(p.uri, "/our-products/")}
                src={p.image.sourceUrl}
              />
            )
          ))}
        </div>
      </div>
    </section>
  );
}
