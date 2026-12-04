// app/news/page.tsx
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import NewsCard from "@/components/news/NewsCard";
import TeamCTA from "@/components/layout/TeamCTA";
import { newsItems } from "@/lib/data/news";

export default function NewsPage() {
  return (
    <main>
      <ProductsPageHero
        breadcrumbLabel="News and insights"
        eyebrow="News and insights"
        heading="From the farm."
        highlight="From the team."
        highlightBreak
        text="Product news, farm stories and updates from Ark Animal Care."
      />

      <section className="mx-auto max-w-[1460px] px-6 py-10 md:py-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {newsItems.map((item, i) => (
            <NewsCard key={item.href} index={i} {...item} />
          ))}
        </div>
      </section>

      <TeamCTA
        eyebrow="Talk to the Ark team"
        heading="A real person when you need advice."
        text="Questions about a product or something you read here? We're here to help."
      />
    </main>
  );
}
