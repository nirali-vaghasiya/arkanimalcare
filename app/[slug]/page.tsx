// app/[slug]/page.tsx
import { notFound } from "next/navigation";
import NewsPostContent from "@/components/news/NewsPostContent";
import TeamCTA from "@/components/layout/TeamCTA";
import { getPostBySlug, getOtherPosts } from "@/lib/queries/posts";

// dynamic single news/blog post page — any WP post slug, one REST call + one for "more from Ark"
export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  const otherPosts = await getOtherPosts(slug);

  return (
    <>
      <NewsPostContent post={post} otherPosts={otherPosts} />
      <TeamCTA
        eyebrow="Talk to the Ark team"
        heading="A real person when you need advice."
        text="Questions about our range or something you read here? We're here to help."
      />
    </>
  );
}
