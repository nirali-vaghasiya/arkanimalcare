// src/lib/graphql-client.ts
const WP_GRAPHQL_URL = process.env.NEXT_PUBLIC_WP_GRAPHQL_URL as string;

// no-store: caching is done ONLY by the caller's "use cache" + cacheTag, so /api/revalidate clears it; a fetch-cache layer here would keep stale data
export async function fetchGraphQL<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  let res: Response | undefined;
  // slow shared WP host answers 502/503/504 under load (e.g. build); retry a few times before failing
  for (let attempt = 0; attempt < 4; attempt++) {
    if (attempt) await new Promise((r) => setTimeout(r, 1500 * attempt));
    res = await fetch(WP_GRAPHQL_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables }),
      cache: "no-store",
    });
    if (![502, 503, 504].includes(res.status)) break;
  }
  if (!res) throw new Error("GraphQL fetch failed: no response");
  if (!res.ok) throw new Error(`GraphQL fetch failed: ${res.status}`);
  const { data, errors } = await res.json();
  if (errors) throw new Error(errors[0]?.message ?? "GraphQL error");
  return data as T;
}
