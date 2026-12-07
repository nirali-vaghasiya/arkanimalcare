// app/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSeoMetadata } from "@/lib/seoMetadata";
import { getSeo } from "@/lib/queries/seo";
import JsonLd from "@/components/seo/JsonLd";
import NewsPostContent from "@/components/news/NewsPostContent";
import TeamCTA from "@/components/layout/TeamCTA";
import { getPostPage } from "@/lib/queries/posts";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return getSeoMetadata("post", (await params).slug);
}

// dynamic single news/blog post page — any WP post slug, one REST call + one for "more from Ark"
export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [{ post, others: otherPosts }, seo] = await Promise.all([getPostPage(slug), getSeo("post", slug)]);

  if (!post) notFound();

  return (
    <>
      <JsonLd seo={seo} />
      <NewsPostContent post={post} otherPosts={otherPosts} />
      <TeamCTA
        eyebrow="Talk to the Ark team"
        heading="A real person when you need advice."
        text="Questions about our range or something you read here? We're here to help."
      />
    </>
  );
}
