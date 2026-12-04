import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/shop/ProductCard";
import TeamCTA from "@/components/layout/TeamCTA";
import ArrowIcon from "@/components/ui/ArrowIcon";

export const metadata: Metadata = {
  title: "Our story | Ark Animal Care",
  description: "Farm animal care, rooted in County Kildare since 1987.",
};

const WP = "https://arkanimalcare.getkgkrunch.com";
const img = (p: string) => (p.startsWith("http") ? p : `${WP}${p}`);

const trustItems = [
  { title: "Established 1987", text: "Farm-animal-focused, County Kildare, Ireland", icon: <path d="M12 3l7 3v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z" /> },
  { title: "Free sale products", text: "No antibiotics, no prescriptions", icon: <path d="M12 2v6m0 0c-3 0-6 2-6 7 0 3 2 5 6 5s6-2 6-5c0-5-3-7-6-7z" /> },
  { title: "Always developing", text: "New products for animal well-being", icon: <path d="M4 5h16v10H8l-4 4V5z" /> },
];

const products = [
  { name: "ARKGUARD CALF", text: "Support for a balanced gut microbiome from the very beginning.", cta: "Discover ARKGUARD CALF", href: "/product/arkguard-calf/", src: "/wp-content/uploads/2026/11/ARKGUARD_-SQUARE.jpg" },
  { name: "STALDREN POWDER DISINFECTANT", text: "Farm hygiene support for everyday use.", cta: "Discover Staldren", href: "/product/staldren-powder-disinfectant/", src: "/wp-content/uploads/2026/04/Staldren.jpg" },
  { name: "VIUSID VET FOR PIGS", text: "Nutritional support for pigs.", cta: "Discover Viusid Vet", href: "/product/viusid-vet-for-pigs/", src: "/wp-content/uploads/2014/06/slides_cow_bgonly.jpg" },
  { name: "URIACID", text: "Practical support for everyday animal care.", cta: "Discover Uriacid", href: "/product/uriacid/", src: "/wp-content/uploads/2014/06/slides_cow_bgonly.jpg" },
  { name: "OPTIWEAN", text: "Support for animals through weaning.", cta: "Discover Optiwean", href: "/product/optiwean/", src: "/wp-content/uploads/2014/06/slides_cow_bgonly.jpg" },
];

const btn = "btn-shine group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors";

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div
          aria-hidden
          className="animate-float-slow pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-primary/5 md:h-[560px] md:w-[560px]"
        />
        <div className="relative mx-auto grid max-w-[1460px] gap-10 px-4 sm:px-6 lg:px-8 py-10 md:grid-cols-2 md:items-center md:py-28">
          <div>
            <nav aria-label="Breadcrumb" className="animate-fade-up mb-4 text-sm text-muted">
              <Link href="/" className="hover:underline">Home</Link> / <span>Our story</span>
            </nav>
            <span className="animate-fade-up badge-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Our story
            </span>
            <h1 className="animate-fade-up mt-5 text-4xl leading-[1.05] tracking-tight text-ink-dark sm:text-5xl md:text-4xl lg:text-5xl xl:text-[3.75rem]" style={{ animationDelay: "0.1s" }}>
              Care for animals.
              <br />
              <span className="relative inline-block text-primary">
                Support for you.
                <svg aria-hidden viewBox="0 0 300 16" className="absolute -bottom-2 left-0 h-3 w-full text-primary/30" preserveAspectRatio="none">
                  <path d="M2 10C60 2 240 2 298 10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="animate-fade-up mt-6 max-w-md text-lg leading-8 text-muted" style={{ animationDelay: "0.2s" }}>
              Farm animal care, rooted in County Kildare since 1987.
            </p>
            <div className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.3s" }}>
              <Link href="/our-products/" className={`${btn} bg-primary text-white hover:bg-primary-alt`}>
                Explore our products
                <ArrowIcon />
              </Link>
              <Link href="/our-team/" className={`${btn} border border-border bg-white text-ink-dark hover:bg-[#f2f2f2]`}>
                Meet our team
              </Link>
            </div>
          </div>
          <div className="animate-fade-up relative" style={{ animationDelay: "0.2s" }}>
            <div className="absolute -inset-4 -z-10 hidden rounded-[2rem] bg-primary/5 md:block" />
            <div className="relative h-72 w-full overflow-hidden rounded-[1.75rem] shadow-2xl md:h-[26rem]">
              <Image
                src={img("/wp-content/uploads/2014/06/slides_cow_bgonly.jpg")}
                alt="Cattle grazing on Irish farmland"
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 rounded-[1.75rem] ring-1 ring-black/5" />
            </div>
            <div className="animate-float-slow absolute -bottom-6 -left-6 hidden max-w-[240px] items-start gap-2 rounded-xl border border-border bg-white p-4 shadow-lg md:flex">
              <span className="mt-0.5 text-2xl leading-none text-primary/30">“</span>
              <div>
                <p className="text-sm font-bold text-ink-dark">Free sale: no antibiotics, no prescriptions.</p>
                <p className="mt-1 text-xs text-muted">Less paperwork, less hassle.</p>
              </div>
            </div>
            <div className="absolute -top-5 -right-5 hidden rounded-full bg-primary px-4 py-2 text-center shadow-lg md:block">
              <p className="text-base leading-none font-extrabold text-white">1987</p>
              <p className="text-[10px] leading-none text-white/80">est.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="relative z-10 bg-white px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1460px] md:-mt-14">
          <div className="grid overflow-hidden rounded-2xl border border-border bg-white shadow-xl shadow-ink/5 sm:grid-cols-3 sm:divide-x sm:divide-border">
            {trustItems.map((item) => (
              <div key={item.title} className="group flex items-start gap-4 p-6 transition-colors hover:bg-trust md:p-7">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 transition-transform duration-300 group-hover:scale-x-[-1]">
                    {item.icon}
                  </svg>
                </span>
                <div>
                  <p className="font-bold text-ink-dark">{item.title}</p>
                  <p className="mt-1 text-sm text-muted">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-[1460px] px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="rounded-2xl bg-warm p-6 sm:p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <span className="badge-eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Who we are
              </span>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">Ark Animal Care, established in 1987, is a Farm Animal focused company based in County Kildare, Ireland.</h2>
            </div>
            <div className="space-y-4 leading-7 text-muted">
              <p>
                Ark Animal Care, established in 1987, is a farm-animal-focused company in County Kildare, Ireland. We
                develop and market products for the most common health issues in farm animals.
              </p>
              <p className="font-semibold text-ink-dark">
                Direct contact with our farmer-customers confirms that our products work.
              </p>
              <p>
                Our products are &ldquo;free sale&rdquo;: no antibiotics and no prescriptions, which means less paperwork
                and less hassle. We keep sourcing, developing and marketing new products for animal well-being.
              </p>
              <Link href="/contact-us/" className={`${btn} bg-primary text-white hover:bg-primary-alt`}>
                Contact Us Today
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TeamCTA />
    </main>
  );
}
