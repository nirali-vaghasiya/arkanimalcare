/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // override built-in profiles: hours = products/categories (1h), weeks = everything else (7d); both cleared on demand via /api/revalidate
  cacheLife: {
    hours: { stale: 300, revalidate: 3600, expire: 86400 },
    weeks: { stale: 3600, revalidate: 604800, expire: 1209600 },
  },
  images: {
    minimumCacheTTL: 2592000,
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
  async rewrites() {
    return [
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
