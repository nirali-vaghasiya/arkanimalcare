// src/components/home/RangeSection.tsx
import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { clean, wpPath } from "@/lib/wpLink";
import type { HomeAcf } from "@/types/home";

export default function RangeSection({ acf }: { acf: HomeAcf }) {
  const link = acf.rangeLink;

  return (
    <section className="mx-auto max-w-[1460px] px-4 sm:px-6 lg:px-8 py-10 md:py-12">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="badge-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {clean(acf.rangeEyebrow)}
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">{clean(acf.rangeHeading)}</h2>
        </div>
        {link && (
          <Link href={wpPath(link.url, "/our-products/")} className="group inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
            {link.title}
            <ArrowIcon />
          </Link>
        )}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {acf.rangeCategory?.nodes.map((c, i) => (
          <Link
            key={c.slug}
            href={wpPath(c.uri, "/our-products/")}
            className="animate-fade-up group relative block h-52 overflow-hidden rounded-2xl bg-warm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            {c.image && (
              <Image
                src={c.image.sourceUrl}
                alt={c.image.altText || c.name}
                fill
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-transparent transition-colors duration-300 group-hover:from-primary/80" />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <strong className="block text-lg font-bold text-white">{c.name}</strong>
              <span className="mt-1 flex max-h-0 translate-y-1 items-center gap-1.5 overflow-hidden text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover:max-h-6 group-hover:translate-y-0 group-hover:opacity-100">
                Explore the range
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
