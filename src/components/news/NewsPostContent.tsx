// src/components/news/NewsPostContent.tsx
import Image from "next/image";
import NewsPostHero from "@/components/news/NewsPostHero";
import MoreNewsSection from "@/components/news/MoreNewsSection";
import PostShare from "@/components/news/PostShare";
import { getPostImage, decodeWPEntities } from "@/lib/postHelpers";
import type { WPPost } from "@/types/post";

// WP shows the featured image above the text; some posts already start with that same image inside the content
function featuredInContent(post: WPPost, src: string): boolean {
  const id = post._embedded?.["wp:featuredmedia"]?.[0]?.id;
  const stem = src.split("/").pop()?.replace(/\.\w+$/, "") ?? "";
  const html = post.content.rendered;
  return (id !== undefined && html.includes(`wp-image-${id}`)) || (stem !== "" && html.includes(stem));
}

// Same as the WP "Hide YouTube Related Videos" plugin: add rel=0 to YouTube iframes inside post HTML
function hideYouTubeRelated(html: string): string {
  return html.replace(/(src=["'](?:https?:)?\/\/(?:www\.)?youtube(?:-nocookie)?\.com\/embed\/[^"'?]+)(\?[^"']*)?(["'])/gi, (_m, base, query, q) => {
    if (query && /[?&]rel=/.test(query)) return `${base}${query}${q}`;
    return `${base}${query ? `${query}&amp;rel=0` : "?rel=0"}${q}`;
  });
}

export default function NewsPostContent({ post, otherPosts }: { post: WPPost; otherPosts: WPPost[] }) {
  const image = getPostImage(post);
  const showImage = image && !featuredInContent(post, image.src);

  return (
    <main>
      <NewsPostHero post={post} />

      <div className="mx-auto max-w-[1460px] px-6 pt-8 pb-4">
        <div className="max-w-4xl">
        {showImage && (
          <div className="relative mb-8 h-[220px] w-full overflow-hidden rounded-2xl bg-bg-alt sm:h-[320px] md:h-[420px]">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 896px) 832px, 100vw" className="object-contain" priority />
          </div>
        )}

        {post.content.rendered && (
          <article
            className="prose text-[15px] text-ink md:text-base [&_a]:text-primary [&_h2]:text-ink-dark [&_h3]:text-ink-dark"
            dangerouslySetInnerHTML={{ __html: hideYouTubeRelated(post.content.rendered) }}
          />
        )}

        <PostShare path={`/${post.slug}/`} title={decodeWPEntities(post.title.rendered)} />
        </div>
      </div>

      <MoreNewsSection posts={otherPosts} />
    </main>
  );
}
