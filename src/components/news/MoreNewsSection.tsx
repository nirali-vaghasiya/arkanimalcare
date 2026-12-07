// src/components/news/MoreNewsSection.tsx
import NewsCard from "@/components/news/NewsCard";
import type { WPPost } from "@/types/post";
import { excerpt } from "@/lib/wpLink";
import { getPostImage, getPostCategory, formatPostDate, decodeWPEntities } from "@/lib/postHelpers";

const WP_URL = process.env.NEXT_PUBLIC_WP_URL as string;

// "more from Ark" strip at the bottom of a single post — same NewsCard used on the /news grid
export default function MoreNewsSection({ posts }: { posts: WPPost[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1460px] px-6 py-10 md:py-14">
      <h2 className="text-xl font-semibold text-ink-dark">More from Ark</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
  );
}
