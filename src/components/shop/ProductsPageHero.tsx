// src/components/shop/ProductsPageHero.tsx
import Image from "next/image";
import Link from "next/link";

interface ProductsPageHeroProps {
  breadcrumbLabel: string;
  eyebrow: string;
  /** plain black part of the heading */
  heading: string;
  /** red part of the heading — gets the home hero's red squiggle underline under just this part */
  highlight: string;
  /** render the highlight on its own line, same as the home hero's two-line heading */
  highlightBreak?: boolean;
  text: string;
  /** category pages (e.g. Cattle) show a photo beside the text; product/bolus listing pages don't */
  heroImage?: { src: string; alt: string };
}

// shared listing-page header (breadcrumb + heading, optional side photo) — used by product-category, our-products and bolus-range pages
export default function ProductsPageHero({
  breadcrumbLabel,
  eyebrow,
  heading,
  highlight,
  highlightBreak,
  text,
  heroImage,
}: ProductsPageHeroProps) {
  const copy = (
    <div>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span>/</span>
        <span className="text-ink-dark">{breadcrumbLabel}</span>
      </nav>
      <span className="badge-eyebrow mt-5">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        {eyebrow}
      </span>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-dark md:text-5xl">
        {heading}
        {heading && highlightBreak && <br />}
        {heading && !highlightBreak && " "}
        <span className="relative inline-block text-primary">
          {highlight}
          <svg
            aria-hidden
            viewBox="0 0 300 16"
            className="absolute -bottom-2 left-0 h-3 w-full text-primary/30"
            preserveAspectRatio="none"
          >
            <path d="M2 10C60 2 240 2 298 10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
          </svg>
        </span>
      </h1>
      <p className="mt-3 max-w-xl text-muted">{text}</p>
    </div>
  );

  if (!heroImage) {
    return (
      <section className="bg-warm px-6 py-10 md:py-14">
        <div className="mx-auto max-w-[1460px]">{copy}</div>
      </section>
    );
  }

  return (
    <section className="bg-warm px-6 py-10 md:py-14">
      <div className="mx-auto grid max-w-[1460px] gap-8 overflow-hidden rounded-2xl bg-warm md:grid-cols-2 md:items-center">
        {copy}
        <div className="relative h-56 w-full overflow-hidden rounded-2xl md:h-80">
          <Image src={heroImage.src} alt={heroImage.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
