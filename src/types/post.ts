// src/types/post.ts
export interface WPPost {
  title: string;
  date: string;
  content: string;
  featuredImage: { node: { sourceUrl: string; altText: string } } | null;
  categories: { nodes: { name: string; slug: string }[] };
}
