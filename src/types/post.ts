// src/types/post.ts
// shapes match wp-json/wp/v2/posts (with _embed=wp:featuredmedia,wp:term), not WPGraphQL
export interface WPPostCategory {
  id: number;
  name: string;
  slug: string;
}

export interface WPPostEmbedded {
  "wp:featuredmedia"?: { id: number; source_url: string; alt_text: string }[];
  "wp:term"?: WPPostCategory[][];
}

export interface WPPost {
  id: number;
  slug: string;
  date: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  link: string;
  yoast_head_json?: { author?: string; og_image?: { url: string }[] };
  _embedded?: WPPostEmbedded;
}
