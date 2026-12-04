// src/lib/wpRest.ts
const WP_URL = process.env.NEXT_PUBLIC_WP_URL as string;

// Plain fetch only — callers wrap it in "use cache", so WordPress is hit only on a cache miss
export async function fetchWPRest<T>(path: string): Promise<T> {
  const res = await fetch(`${WP_URL}/wp-json${path}`);
  if (!res.ok) throw new Error(`WP REST fetch failed: ${res.status} ${path}`);
  return res.json() as Promise<T>;
}
