// next.config.ts
import type { NextConfig } from "next";

// A search or an old style address has endless versions, so it cannot be a ready-made page
const EVENT_QUERIES = ["tribe-bar-search", "tribe-bar-date", "eventDisplay", "paged"];

// Every address the WordPress media library can have (live site and test backend)
const IMAGE_HOSTS = [
  "www.clarkesfuneraldirectors.ie",
  "clarkesfuneraldirectors.ie",
  "clarkesfuneraldirectors.getkgkrunch.com",
];

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: EVENT_QUERIES.map((key) => ({
        source: "/events/:path*",
        has: [{ type: "query" as const, key, value: ".+" }],
        destination: "/events-search/:path*",
      })),
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    // Page numbers moved from ?page=2 to /page/2
    return [
      {
        source: "/news",
        has: [{ type: "query" as const, key: "page", value: "(?<n>[2-9]|[1-9]\\d+)" }],
        destination: "/news/page/:n",
        permanent: true,
      },
    ];
  },
  images: {
    // Keep optimized images for 30 days so Vercel does not remake them often
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // One format and one quality means fewer versions of each image
    formats: ["image/webp"],
    qualities: [75],
    // WordPress media library is the only remote image source
    remotePatterns: IMAGE_HOSTS.map((hostname) => ({
      protocol: "https" as const,
      hostname,
      pathname: "/wp-content/uploads/**",
    })),
  },
};

export default nextConfig;
