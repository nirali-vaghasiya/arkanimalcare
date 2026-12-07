/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // WP host is slow and returns 503 when 11 build workers hit it together
  experimental: { cpus: 2, staticGenerationMaxConcurrency: 2 },
  // override built-in profiles: hours = products/categories (1h), weeks = everything else (7d); both cleared on demand via /api/revalidate
  cacheLife: {
    hours: { stale: 300, revalidate: 3600, expire: 86400 },
    weeks: { stale: 3600, revalidate: 604800, expire: 1209600 },
  },
  images: {
    // optimizer cache survives /api/revalidate (that only clears data); WP upload URLs change on re-upload, so a year is safe
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "arkanimalcare.getkgkrunch.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // serve WP uploads (PDF flyers etc.) from the Next domain: /wp-content/uploads/... is proxied to WordPress
  // old /sitemap.xml name; Yoast's index lives at /sitemap_index.xml
  async redirects() {
    return [{ source: "/sitemap.xml", destination: "/sitemap_index.xml", permanent: true }];
  },
  // browsers always ask /favicon.ico; without a file it hit the [slug] route (4.8s) — serve the PNG and cache 1 week
  async headers() {
    const week = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=604800" }];
    return [
      { source: "/favicon.ico", headers: week },
      { source: "/images/:path*", headers: week },
      // WP uploads proxied through Next: browser + CDN keep them for a year, no re-download on repeat visits
      { source: "/wp-content/uploads/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
  async rewrites() {
    return [
      { source: "/favicon.ico", destination: "/images/cropped-arkfav-1.png" },
      // Yoast sitemaps are mirrored from WP through one route handler
      { source: "/sitemap_index.xml", destination: "/api/sitemap/sitemap_index" },
      { source: "/:name(.+-sitemap\\d*).xml", destination: "/api/sitemap/:name" },
      {
        source: "/wp-content/uploads/:path*",
        destination: `${process.env.NEXT_PUBLIC_WP_URL}/wp-content/uploads/:path*`,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
