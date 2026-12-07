// src/lib/graphql-client.ts
const WP_GRAPHQL_URL = process.env.NEXT_PUBLIC_WP_GRAPHQL_URL as string;

// `tags` = fetch-cache tags: the POST response is cached 1 week by Next's fetch cache, which a "use cache" tag does NOT clear.
// Pass the same tags as the surrounding cacheTag() so /api/revalidate really refetches from WordPress.
export async function fetchGraphQL<T>(query: string, variables?: Record<string, unknown>, tags?: string[]): Promise<T> {
  const res = await fetch(WP_GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 604800, ...(tags ? { tags } : {}) }, // 1 week — matches site-wide WP content cache
  });
  if (!res.ok) throw new Error(`GraphQL fetch failed: ${res.status}`);
  const { data, errors } = await res.json();
  if (errors) throw new Error(errors[0]?.message ?? "GraphQL error");
  return data as T;
}
