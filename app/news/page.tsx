// app/news/page.tsx
import type { Metadata } from "next";
import ProductsPageHero from "@/components/shop/ProductsPageHero";
import NewsCard from "@/components/news/NewsCard";
import TeamCTA from "@/components/layout/TeamCTA";
import { getAllPosts } from "@/lib/queries/posts";
import { excerpt } from "@/lib/wpLink";
import { getPostImage, getPostCategory, formatPostDate, decodeWPEntities } from "@/lib/postHelpers";

const WP_URL = process.env.NEXT_PUBLIC_WP_URL as string;

// no WP page exists at /news/, so there is no Yoast data to fetch
export const metadata: Metadata = { title: "News and insights | Ark Animal Care" };

export default async function NewsPage() {
  const posts = await getAllPosts(); // 1 cached call, all cards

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
          {posts.map((post, i) => (
            <NewsCard
              key={post.slug}
              index={i}
              title={decodeWPEntities(post.title.rendered)}
              href={`/${post.slug}/`}
              src={getPostImage(post)?.src ?? `${WP_URL}/wp-content/uploads/2017/09/logo150.png`}
              date={formatPostDate(post.date)}
              category={getPostCategory(post)}
              excerpt={excerpt(post.excerpt.rendered, 140)}
            />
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
