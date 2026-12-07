// src/lib/postHelpers.ts
import type { WPPost } from "@/types/post";

// REST's `_embedded` fields are optional/nested — these keep that unwrapping out of every component
export function getPostImage(post: WPPost): { src: string; alt: string } | null {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  if (media?.source_url) return { src: media.source_url, alt: media.alt_text || post.title.rendered };
  // some featured media is not public in REST; Yoast still exposes the image URL
  const og = post.yoast_head_json?.og_image?.[0]?.url;
  return og ? { src: og, alt: post.title.rendered } : null;
}

// Polylang puts non-default languages under /fr/, /de/ ...; the site shows English only
export const isEnglishPost = (post: WPPost) => !new URL(post.link).pathname.match(/^\/[a-z]{2}\//);

export function getPostCategory(post: WPPost): string {
  return post._embedded?.["wp:term"]?.[0]?.[0]?.name ?? "News";
}

export function getPostCategorySlug(post: WPPost): string | null {
  return post._embedded?.["wp:term"]?.[0]?.[0]?.slug ?? null;
}

export function formatPostDate(date: string): string {
  return new Date(date).toLocaleDateString("en-IE", { year: "numeric", month: "long", day: "numeric" });
}

// WP strips HTML tags from reading-time estimates elsewhere; here we just need a rough word count
export function estimateReadingMinutes(html: string): number {
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

const HTML_ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&#8217;": "’",
  "&#8216;": "‘",
  "&#8220;": "“",
  "&#8221;": "”",
  "&#8211;": "–",
  "&#8212;": "—",
  "&nbsp;": " ",
  "&#038;": "&",
};

// WP's REST `title.rendered` is HTML-escaped text, not markup — decode the handful of entities WP actually emits
export function decodeWPEntities(text: string): string {
  return text.replace(/&#?\w+;/g, (entity) => HTML_ENTITIES[entity] ?? entity);
}
