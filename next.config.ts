// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Keep optimized images for 30 days so Vercel does not remake them often
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // One format and one quality means fewer versions of each image
    formats: ["image/webp"],
    qualities: [75],
    // WordPress media library is the only remote image source
    remotePatterns: [
      {
        protocol: "https",
        hostname: "clarkesfuneraldirectors.getkgkrunch.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
