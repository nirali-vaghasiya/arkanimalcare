// src/components/news/NewsPostContent.tsx
import NewsPostHero from "@/components/news/NewsPostHero";
import MoreNewsSection from "@/components/news/MoreNewsSection";
import type { WPPost } from "@/types/post";

interface NewsPostContentProps {
  post: WPPost;
  otherPosts: WPPost[];
}

// single news/blog post — hero (breadcrumb, category, date, reading time, overlapping image) + centered body copy + related posts
export default function NewsPostContent({ post, otherPosts }: NewsPostContentProps) {
  return (
    <main>
      <NewsPostHero post={post} />

      {post.content.rendered && (
        <article
          className="prose mx-auto max-w-3xl px-6 pt-10 pb-4 text-[15px] text-ink md:text-base [&_a]:text-primary [&_h2]:text-ink-dark [&_h3]:text-ink-dark"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />
      )}

      <MoreNewsSection posts={otherPosts} />
    </main>
  );
}
