// src/lib/queries/posts.ts
import { fetchGraphQL } from "@/lib/graphql-client";
import type { WPPost } from "@/types/post";

const POST_BY_SLUG_QUERY = `
  query PostBySlug($uri: ID!) {
    post(id: $uri, idType: URI) {
      title
      date
      content
      featuredImage {
        node {
          sourceUrl
          altText
        }
      }
      categories {
        nodes {
          name
          slug
        }
      }
    }
  }
`;

// single GraphQL call — only the fields the news detail page renders
export async function getPostBySlug(slug: string): Promise<WPPost | null> {
  const data = await fetchGraphQL<{ post: WPPost | null }>(POST_BY_SLUG_QUERY, { uri: slug });
  return data.post;
}
