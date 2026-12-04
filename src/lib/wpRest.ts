// src/lib/wpRest.ts
const WP_URL = process.env.NEXT_PUBLIC_WP_URL as string;

// single REST wrapper used by every lib/queries/*.ts call — mirrors fetchGraphQL's shape (path, revalidate)
export async function fetchWPRest<T>(path: string, revalidate: number = 86400): Promise<T> {
  const res = await fetch(`${WP_URL}/wp-json${path}`, { next: { revalidate } });
  if (!res.ok) throw new Error(`WP REST fetch failed: ${res.status} ${path}`);
  return res.json() as Promise<T>;
}
