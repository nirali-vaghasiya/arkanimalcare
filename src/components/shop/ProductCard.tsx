// src/components/shop/ProductCard.tsx
import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

export interface ProductCardProps {
  name: string;
  text: string;
  cta: string;
  href: string;
  src: string;
  /** stagger index for the scroll-in animation, e.g. the card's position in a grid */
  index?: number;
}

// shared across homepage, shop listing and category pages — one card design everywhere
export default function ProductCard({ name, text, cta, href, src, index = 0 }: ProductCardProps) {
  return (
    <Link
      href={href}
      style={{ animationDelay: `${index * 0.08}s` }}
      className="animate-fade-up group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
    >
      <div className="relative h-56 w-full overflow-hidden bg-bg-alt">
        <div
          aria-hidden
          className="absolute inset-0 scale-90 rounded-full bg-primary/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {src && (
        <Image
          src={src}
          alt={name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="relative object-contain p-6 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-2"
        />
        )}
      </div>
      <div className="flex flex-1 items-end justify-between gap-3 p-5">
        <div>
          <h3 className="text-lg font-bold text-ink-dark">{name}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
          <span className="mt-4 inline-block text-sm font-semibold text-primary">{cta}</span>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
          <ArrowIcon />
        </span>
      </div>
    </Link>
  );
}
