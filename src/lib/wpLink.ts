// src/lib/wpLink.ts
const WP_ORIGIN = "https://arkanimalcare.getkgkrunch.com";

// WP gives absolute or slash-less urls; normalise so next/link stays internal
export function wpPath(url: string | undefined | null, fallback: string): string {
  if (!url) return fallback;
  const path = url.startsWith(WP_ORIGIN) ? url.slice(WP_ORIGIN.length) || "/" : url;
  if (/^https?:\/\//.test(path)) return path;
  return path.endsWith("/") || path.includes("#") || path.includes("?") ? path : `${path}/`;
}

// ACF textareas end with blank lines
export const clean = (s: string | null | undefined) => s?.trim() ?? "";

// shortDescription is WP html; card shows a short plain excerpt
export function excerpt(html: string | null | undefined, max = 110): string {
  const text = (html ?? "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
}
