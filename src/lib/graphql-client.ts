// src/lib/graphql-client.ts
const WP_GRAPHQL_URL = process.env.NEXT_PUBLIC_WP_GRAPHQL_URL as string;

// no-store: caching is done ONLY by the caller's "use cache" + cacheTag, so /api/revalidate clears it; a fetch-cache layer here would keep stale data
export async function fetchGraphQL<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const res = await fetch(WP_GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`GraphQL fetch failed: ${res.status}`);
  const { data, errors } = await res.json();
  if (errors) throw new Error(errors[0]?.message ?? "GraphQL error");
  return data as T;
}
