// src/lib/queries/posts.ts
import { fetchWPRest } from "@/lib/wpRest";
import type { WPPost } from "@/types/post";

const DAY = 86400; // 1 day cache, per project ask
const EMBED = "_embed=wp:featuredmedia,wp:term";

// one REST call — the whole /news grid, featured image + category embedded so no per-card fetch
export async function getAllPosts(perPage = 24): Promise<WPPost[]> {
  return fetchWPRest<WPPost[]>(`/wp/v2/posts?per_page=${perPage}&${EMBED}`, DAY);
}

// one REST call — single post by slug, for the dynamic /[slug] detail page
export async function getPostBySlug(slug: string): Promise<WPPost | null> {
  const posts = await fetchWPRest<WPPost[]>(`/wp/v2/posts?slug=${slug}&${EMBED}`, DAY);
  return posts[0] ?? null;
}

// one REST call — a few other posts for the "more from Ark" strip, current post filtered out by the caller
export async function getOtherPosts(excludeSlug: string, limit = 3): Promise<WPPost[]> {
  const posts = await fetchWPRest<WPPost[]>(`/wp/v2/posts?per_page=${limit + 1}&${EMBED}`, DAY);
  return posts.filter((p) => p.slug !== excludeSlug).slice(0, limit);
}
