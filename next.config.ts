import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Notion serves page images from signed S3 URLs (and sometimes its own
    // proxy) — same hosts proven out on the previous build of this site.
    remotePatterns: [
      { protocol: "https", hostname: "**.amazonaws.com" },
      { protocol: "https", hostname: "**.notion.so" },
      { protocol: "https", hostname: "**.notion-static.com" },
    ],
  },
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
