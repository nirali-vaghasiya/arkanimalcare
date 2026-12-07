// src/lib/queries/posts.ts
import { cacheLife, cacheTag } from "next/cache";
import { fetchWPRest } from "@/lib/wpRest";
import { newsTags } from "@/lib/cacheTags";
import { isEnglishPost } from "@/lib/postHelpers";
import type { WPPost } from "@/types/post";

const EMBED = "_embed=wp:featuredmedia,wp:term";

// News grid: one cached call, featured image + category embedded, weekly refresh
export async function getAllPosts(): Promise<WPPost[]> {
  "use cache";
  cacheTag(...newsTags("page:news"));
  cacheLife("weeks");

  return (await fetchWPRest<WPPost[]>(`/wp/v2/posts?per_page=24&${EMBED}`)).filter(isEnglishPost);
}

// Post page: one cached call returns the post and the "more from Ark" strip together
export async function getPostPage(slug: string, limit = 3) {
  "use cache";
  cacheTag(...newsTags(`post:${slug}`));
  cacheLife("weeks");

  const posts = (await fetchWPRest<WPPost[]>(`/wp/v2/posts?per_page=24&${EMBED}`)).filter(isEnglishPost);
  const post = posts.find((p) => p.slug === slug) ?? null;
  return { post, others: posts.filter((p) => p.slug !== slug).slice(0, limit) };
}
