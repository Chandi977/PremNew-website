import type { NextConfig } from "next";

import { legacyRedirects, spacedRedirects } from "./src/app/_shared/redirects";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...Object.entries(legacyRedirects).map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      ...spacedRedirects.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      {
        source: "/about/our-principles",
        destination: "/about/growth-and-investment",
        permanent: true,
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
        pathname: "/photos/**",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Note: Next.js 16 removed 'outputDir' and 'buildProfiling' options.
  // Profiling is not generated as a separate JSON file by default in this version.
};

export default nextConfig;
