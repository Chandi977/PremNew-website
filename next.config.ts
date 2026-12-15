import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/about/our-principles",
        destination: "/about/growth-and-investment",
        permanent: true,
      },
      {
        source: "/products/security-bags",
        destination: "/products/flexible-laminates-pouches",
        permanent: true,
      },
      {
        source: "/products/child-resistant-pouches",
        destination: "/products/flexible-laminates-pouches",
        permanent: true,
      },
      {
        source: "/products/peel-and-seal-bags",
        destination: "/products/flexible-laminates-pouches",
        permanent: true,
      },
      {
        source: "/products/bubble-pouch",
        destination: "/products/flexible-laminates-pouches",
        permanent: true,
      },
      {
        source: "/products/void-tapes",
        destination: "/products/packpro-tapes",
        permanent: true,
      },
      {
        source: "/products/paper-cups-and-plates",
        destination: "/products/packaging-solutions",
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
