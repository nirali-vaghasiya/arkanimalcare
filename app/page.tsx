import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/shop/ProductCard";
import TeamCTA from "@/components/layout/TeamCTA";
import ArrowIcon from "@/components/ui/ArrowIcon";

const WP = "https://arkanimalcare.getkgkrunch.com";
const img = (p: string) => (p.startsWith("http") ? p : `${WP}${p}`);

const categories = [
  { name: "Cattle", cta: "Explore cattle care", href: "/product-category/cattle/", src: "/wp-content/uploads/2014/06/slides_cow_bgonly.jpg" },
  { name: "Sheep", cta: "Explore sheep care", href: "/product-category/sheep/", src: "/wp-content/uploads/2026/01/lambing_blog_pic.jpg" },
  { name: "Pigs", cta: "Explore pig care", href: "/product-category/pig/", src: "https://images.unsplash.com/photo-1657856636736-e93a84e63673?auto=format&fit=crop&w=600&q=80" },
  { name: "Horses", cta: "Explore equine care", href: "/product-category/horses/", src: "https://images.unsplash.com/photo-1647431102876-d986b8a5a6a5?auto=format&fit=crop&w=600&q=80" },
  { name: "Farm hygiene", cta: "Explore the range", href: "/product-category/enviromental-products/", src: "/wp-content/uploads/2026/04/Staldren.jpg" },
];

const products = [
  { name: "Ark Calf Saver", text: "Concentrated energy support for newborn calves after a difficult calving.", cta: "Discover Calf Saver", href: "/product/calf-saver/", src: "/wp-content/uploads/2019/10/Calfsaver_1.png" },
  { name: "ARKGUARD CALF", text: "Support for a balanced gut microbiome from the very beginning.", cta: "Discover ARKGUARD CALF", href: "/product/arkguard-calf/", src: "/wp-content/uploads/2026/11/ARKGUARD_-SQUARE.jpg" },
  { name: "Colostart for Calves", text: "Explore colostrum support for those important first hours.", cta: "Discover Colostart", href: "/product/ark-colostart-for-calves/", src: "/wp-content/uploads/2014/07/ColostartForCalves-300x300.jpg" },
  { name: "Colostart for Lambs", text: "Practical support for your newborn lamb care routine.", cta: "Explore lamb care", href: "/product/ark-colostart-for-lambs/", src: "/wp-content/uploads/2021/02/ColostartLambs250g-450x450.jpg" },
];

const stories = [
  { quote: "Just one bottle of Ark Calf Saver gets the calf up on its feet very quickly.", by: "Martin Mc McMahon, Co. Clare" },
  { quote: "It is easy to use and no mess.", by: "Larry Hannon, Dairy Farmer, Co. Kildare" },
];

const trustItems = [
  {
    title: "Animal care since 1987",
    text: "Based in County Kildare, Ireland",
    icon: (
      <path d="M12 3l7 3v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z" />
    ),
  },
  {
    title: "Practical products",
    text: "For everyday farm animal care",
    icon: <path d="M12 2v6m0 0c-3 0-6 2-6 7 0 3 2 5 6 5s6-2 6-5c0-5-3-7-6-7z" />,
  },
  {
    title: "People you can talk to",
    text: "Product guidance from the Ark team",
    icon: (
      <path d="M4 5h16v10H8l-4 4V5z" />
    ),
  },
];

const btn = "btn-shine group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div
          aria-hidden
          className="animate-float-slow pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-primary/5 md:h-[560px] md:w-[560px]"
        />
        <div className="relative mx-auto grid max-w-[1460px] gap-10 px-6 py-12 md:grid-cols-2 md:items-center md:py-28">
          <div>
            <span className="animate-fade-up badge-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Practical animal care · Since 1987
            </span>
            <h1
              className="animate-fade-up mt-5 text-5xl leading-[1.05] tracking-tight text-ink-dark md:text-[3.75rem]"
              style={{ animationDelay: "0.1s" }}
            >
              Good care.
              <br />
              <span className="relative inline-block text-primary">
                From the first day.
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
            <p
              className="animate-fade-up mt-6 max-w-md text-lg leading-8 text-muted"
              style={{ animationDelay: "0.2s" }}
            >
              Support for the animals you care for, every day. Explore Ark’s range of nutrition, health and farm
              hygiene products, backed by a team you can talk to.
            </p>
            <div className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.3s" }}>
              <Link href="/our-products/" className={`${btn} bg-primary text-white hover:bg-primary-alt`}>
                Explore our products
                <ArrowIcon />
              </Link>
              <Link
                href="/find-your-nearest-stockist/"
                className={`${btn} border border-border bg-white text-ink-dark hover:bg-[#f2f2f2]`}
              >
                Find a stockist
              </Link>
            </div>
            <div
              className="animate-fade-up mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm"
              style={{ animationDelay: "0.4s" }}
            >
              <div>
                <p className="text-2xl font-extrabold text-ink-dark">35+</p>
                <p className="text-muted">Years in animal care</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-ink-dark">4</p>
                <p className="text-muted">Species ranges supported</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-ink-dark">100%</p>
                <p className="text-muted">Based in Co. Kildare, IE</p>
              </div>
            </div>
          </div>
          <div className="animate-fade-up relative" style={{ animationDelay: "0.2s" }}>
            <div className="absolute -inset-4 -z-10 hidden rounded-[2rem] bg-primary/5 md:block" />
            <div className="relative h-72 w-full overflow-hidden rounded-[1.75rem] shadow-2xl md:h-[26rem]">
              <Image
                src={img("/wp-content/uploads/2014/06/slides_cow_bgonly.jpg")}
                alt="Cow on an Irish farm"
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 rounded-[1.75rem] ring-1 ring-black/5" />
            </div>
            <div className="animate-float-slow absolute -bottom-6 -left-6 hidden max-w-[220px] items-start gap-2 rounded-xl border border-border bg-white p-4 shadow-lg md:flex">
              <span className="mt-0.5 text-2xl leading-none text-primary/30">“</span>
              <div>
                <p className="text-sm font-bold text-ink-dark">Rooted in Ireland.</p>
                <p className="mt-1 text-xs text-muted">Focused on farm animals.</p>
              </div>
            </div>
            <div className="absolute -top-5 -right-5 hidden rounded-full bg-primary px-4 py-2 text-center shadow-lg md:block">
              <p className="text-base leading-none font-extrabold text-white">35+</p>
              <p className="text-[10px] leading-none text-white/80">years</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="relative z-10 bg-white px-6">
        <div className="mx-auto -mt-10 max-w-[1460px] md:-mt-14">
          <div className="grid overflow-hidden rounded-2xl border border-border bg-white shadow-xl shadow-ink/5 sm:grid-cols-3 sm:divide-x sm:divide-border">
            {trustItems.map((item) => (
              <div key={item.title} className="group flex items-start gap-4 p-6 transition-colors hover:bg-trust md:p-7">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5 transition-transform duration-300 group-hover:scale-x-[-1]"
                  >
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

      {/* Range */}
      <section className="mx-auto max-w-[1460px] px-6 py-12 md:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="badge-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Find your range
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">Care for every part of the farm.</h2>
          </div>
          <Link href="/our-products/" className="group inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
            View all products
            <ArrowIcon />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((c, i) => (
            <Link
              key={c.name}
              href={c.href}
              className="animate-fade-up group relative block h-52 overflow-hidden rounded-2xl bg-warm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <Image
                src={img(c.src)}
                alt={c.name}
                fill
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-transparent transition-colors duration-300 group-hover:from-primary/80" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <strong className="block text-lg font-bold text-white">{c.name}</strong>
                <span className="mt-1 flex max-h-0 translate-y-1 items-center gap-1.5 overflow-hidden text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover:max-h-6 group-hover:translate-y-0 group-hover:opacity-100">
                  {c.cta}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-white py-12 md:py-20">
        <div className="mx-auto max-w-[1460px] px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="badge-eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Featured products
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">A good place to start.</h2>
            </div>
            <Link href="/brand/bolus-range/" className="group inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
              Explore our bolus range
              <ArrowIcon />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p, i) => (
              <ProductCard key={p.name} index={i} name={p.name} text={p.text} cta={p.cta} href={p.href} src={img(p.src)} />
            ))}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="mx-auto max-w-[1460px] px-6 py-6 md:py-10">
       <div className="rounded-2xl bg-warm p-6 md:p-10">
        <span className="badge-eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          What farmers say
        </span>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">From the farm. In their words.</h2>
        <p className="mt-3 max-w-xl text-muted">Hear from farmers using Ark products as part of their everyday animal care.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {stories.map((s) => (
            <blockquote key={s.by} className="rounded-xl bg-white p-8">
              <p className="text-xl leading-8">“{s.quote}”</p>
              <footer className="mt-4 text-sm text-muted">{s.by} · on Ark Calf Saver</footer>
            </blockquote>
          ))}
        </div>
        <Link href="/product/calf-saver/" className="group mt-6 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
          More Calf Saver stories
          <ArrowIcon />
        </Link>
       </div>
      </section>

      {/* Team / contact — shared section, see src/components/layout/TeamCTA.tsx */}
      <TeamCTA
        eyebrow="Talk to the Ark team"
        heading="A real person when you need advice."
        text="Questions about a product or where to find it? Talk to Mark, Ann, Kit or Miguel — we're here to help."
      />

      {/* Newsletter */}
      <section className="mx-auto my-6 max-w-[1460px] px-6 md:my-10">
        <div className="relative overflow-hidden rounded-2xl border border-[#e5e2dd] bg-newsletter px-6 py-12 md:px-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage: "radial-gradient(var(--color-border) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
              maskImage: "radial-gradient(ellipse at center, black 0%, transparent 72%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, black 0%, transparent 72%)",
            }}
          />
          <div className="animate-float-slow pointer-events-none absolute -top-10 -right-10 hidden h-40 w-40 rounded-full bg-primary/5 md:block" />
          <div className="relative flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
            <div className="max-w-md">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-xl text-primary">
                ✉
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-dark">Keep in touch.</h2>
              <p className="mt-3 text-muted">
                Sign up for Ark product news, farm-care tips and updates — straight from the team, no spam.
              </p>
            </div>
            <Link href="/newsletter-subscription/" className={`${btn} shrink-0 bg-primary text-white hover:bg-primary-alt`}>
              Join our newsletter
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
