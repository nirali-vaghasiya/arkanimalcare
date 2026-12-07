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

// Yoast data that WP puts on every REST post (only the fields we read)
export interface YoastHead {
  title?: string;
  description?: string;
  canonical?: string;
  robots?: { index?: string; follow?: string };
  og_title?: string;
  og_description?: string;
  og_type?: string;
  og_site_name?: string;
  article_modified_time?: string;
  og_image?: { url: string; width?: number; height?: number }[];
  twitter_title?: string;
  twitter_description?: string;
  twitter_image?: string;
  twitter_misc?: Record<string, string>;
  author?: string;
  schema?: unknown;
}

export interface WPPost {
  id: number;
  slug: string;
  date: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  link: string;
  yoast_head_json?: YoastHead;
  _embedded?: WPPostEmbedded;
}
