import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/intelligence", destination: "/", permanent: true },
      { source: "/pricing", destination: "/websites", permanent: true },
      { source: "/resources", destination: "/", permanent: true },
      { source: "/audit", destination: "/contact", permanent: true },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
