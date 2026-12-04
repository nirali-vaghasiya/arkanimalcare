const WP = "https://arkanimalcare.getkgkrunch.com";
const img = (p: string) => (p.startsWith("http") ? p : `${WP}${p}`);

const categories = [
  { name: "Cattle", cta: "Explore cattle care →", href: "/product-category/cattle/", src: "/wp-content/uploads/2014/06/slides_cow_bgonly.jpg" },
  { name: "Sheep", cta: "Explore sheep care →", href: "/product-category/sheep/", src: "/wp-content/uploads/2026/01/lambing_blog_pic.jpg" },
  { name: "Pigs", cta: "Explore pig care →", href: "/product-category/pig/", src: "https://images.unsplash.com/photo-1657856636736-e93a84e63673?auto=format&fit=crop&w=600&q=80" },
  { name: "Horses", cta: "Explore equine care →", href: "/product-category/horses/", src: "https://images.unsplash.com/photo-1647431102876-d986b8a5a6a5?auto=format&fit=crop&w=600&q=80" },
  { name: "Farm hygiene", cta: "Explore the range →", href: "/product-category/enviromental-products/", src: "/wp-content/uploads/2026/04/Staldren.jpg" },
];

const products = [
  { name: "Ark Calf Saver", text: "Concentrated energy support for newborn calves after a difficult calving.", cta: "Discover Calf Saver →", href: "/product/calf-saver/", src: "/wp-content/uploads/2019/10/Calfsaver_1.png" },
  { name: "ARKGUARD CALF", text: "Support for a balanced gut microbiome from the very beginning.", cta: "Discover ARKGUARD CALF →", href: "/product/arkguard-calf/", src: "/wp-content/uploads/2026/11/ARKGUARD_-SQUARE.jpg" },
  { name: "Colostart for Calves", text: "Explore colostrum support for those important first hours.", cta: "Discover Colostart →", href: "/product/ark-colostart-for-calves/", src: "/wp-content/uploads/2014/07/ColostartForCalves-300x300.jpg" },
  { name: "Colostart for Lambs", text: "Practical support for your newborn lamb care routine.", cta: "Explore lamb care →", href: "/product/ark-colostart-for-lambs/", src: "/wp-content/uploads/2021/02/ColostartLambs250g-450x450.jpg" },
];

const stories = [
  { quote: "Just one bottle of Ark Calf Saver gets the calf up on its feet very quickly.", by: "Martin Mc McMahon, Co. Clare" },
  { quote: "It is easy to use and no mess.", by: "Larry Hannon, Dairy Farmer, Co. Kildare" },
];

const btn = "inline-flex h-12 items-center justify-center rounded-full px-6 font-medium transition-colors";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1460px] gap-10 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">Practical animal care. Since 1987.</p>
            <h1 className="text-5xl font-semibold leading-tight tracking-tight text-ink md:text-6xl">
              Good care.<br />From the first day.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-8">
              Support for the animals you care for, every day. Explore Ark’s range of nutrition, health and farm hygiene products, backed by a team you can talk to.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="/our-products" className={`${btn} bg-primary text-white hover:bg-primary-alt`}>Explore our products →</a>
              <a href="/find-your-nearest-stockist" className={`${btn} border border-border bg-white text-ink hover:bg-[#f2f2f2]`}>Find a stockist</a>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img("/wp-content/uploads/2014/06/slides_cow_bgonly.jpg")} alt="Cow on an Irish farm" className="h-72 w-full rounded-2xl object-cover md:h-96" />
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-white px-6">
        <div className="mx-auto grid max-w-[1460px] gap-6 rounded-xl border border-border bg-trust px-6 py-6 text-center sm:grid-cols-3">
          {[
            ["Animal care since 1987", "Based in County Kildare, Ireland"],
            ["Practical products", "For everyday farm animal care"],
            ["People you can talk to", "Product guidance from the Ark team"],
          ].map(([t, s]) => (
            <div key={t}>
              <p className="font-semibold text-primary">{t}</p>
              <p className="text-sm text-muted">{s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Range */}
      <section className="mx-auto max-w-[1460px] px-6 py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-primary">Find your range</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Care for every part of the farm.</h2>
          </div>
          <a href="/our-products" className="font-medium text-primary hover:underline">View all products →</a>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((c) => (
            <a key={c.name} href={c.href} className="group overflow-hidden rounded-xl bg-warm transition-shadow hover:shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(c.src)} alt={c.name} className="h-40 w-full object-cover" />
              <div className="p-4">
                <strong className="block text-lg text-primary">{c.name}</strong>
                <span className="mt-1 block text-sm text-muted group-hover:text-ink">{c.cta}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1460px] px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-primary">Featured products</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">A good place to start.</h2>
            </div>
            <a href="/brand/bolus-range" className="font-medium text-primary hover:underline">Explore our bolus range →</a>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <a key={p.name} href={p.href} className="flex flex-col overflow-hidden rounded-xl border border-border bg-white transition-shadow hover:shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(p.src)} alt={p.name} className="h-52 w-full bg-white object-contain p-3" />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted">{p.text}</p>
                  <span className="mt-4 text-sm font-medium text-primary">{p.cta}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="mx-auto max-w-[1460px] px-6 py-10">
       <div className="rounded-2xl bg-warm p-8 md:p-10">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">What farmers say</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">From the farm. In their words.</h2>
        <p className="mt-3 max-w-xl text-muted">Hear from farmers using Ark products as part of their everyday animal care.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {stories.map((s) => (
            <blockquote key={s.by} className="rounded-xl bg-white p-8">
              <p className="text-xl leading-8">“{s.quote}”</p>
              <footer className="mt-4 text-sm text-muted">{s.by} · on Ark Calf Saver</footer>
            </blockquote>
          ))}
        </div>
        <a href="/product/calf-saver" className="mt-6 inline-block font-medium text-primary hover:underline">More Calf Saver stories →</a>
       </div>
      </section>

      {/* Team / contact */}
      <section className="mx-auto max-w-[1460px] px-6 py-10">
        <div className="grid gap-10 rounded-2xl bg-ink p-8 text-[#e1e1e1] md:grid-cols-2 md:items-center md:p-12">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-[#efa8a8]">A real person. When you need advice.</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">Meet the Ark team</h2>
            <p className="mt-4 max-w-md leading-7 opacity-90">
              Questions about a product or where to find it? Talk to Mark, Ann, Kit or Miguel. We’re here to help you find the right information.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="/contact-us" className={`${btn} bg-primary text-white hover:bg-primary-alt`}>Contact the team →</a>
              <a href="/about-us" className={`${btn} border border-white/30 hover:bg-white/10`}>Our story</a>
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 p-8">
            <p className="text-sm uppercase tracking-widest opacity-80">Let’s talk</p>
            <a href="tel:+35345433203" className="mt-1 block text-3xl font-semibold">+353 45 433203</a>
            <p className="mt-6 opacity-90">Prefer to find a local supplier?</p>
            <a href="/find-your-nearest-stockist" className="font-medium underline">Find your nearest stockist →</a>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto my-10 max-w-[1460px] rounded-xl border border-[#e5e2dd] bg-newsletter px-6 py-10 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Keep in touch.</h2>
        <p className="mt-3 text-muted">Sign up for Ark product news and updates.</p>
        <a href="/newsletter-subscription" className={`${btn} mt-6 bg-primary text-white hover:bg-primary-alt`}>Join our newsletter →</a>
      </section>

    </main>
  );
}
