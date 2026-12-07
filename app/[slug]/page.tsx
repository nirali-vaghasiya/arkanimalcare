// app/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { seoToMetadata } from "@/lib/seoMetadata";
import JsonLd from "@/components/seo/JsonLd";
import NewsPostContent from "@/components/news/NewsPostContent";
import TeamCTA from "@/components/layout/TeamCTA";
import { getPostPage } from "@/lib/queries/posts";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return seoToMetadata((await getPostPage((await params).slug)).seo);
}

// dynamic single news/blog post page — any WP post slug, one REST call (post, "more from Ark" and Yoast seo together)
export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { post, others: otherPosts, seo } = await getPostPage(slug);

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
