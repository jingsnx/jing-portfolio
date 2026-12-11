import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the about-page photo out of Google/Bing image search.
  async headers() {
    return [
      {
        source: "/about/:path*.jpg",
        headers: [
          { key: "X-Robots-Tag", value: "noimageindex, noai, noimageai" },
        ],
      },
    ];
  },
  // Old section URLs from before the work / design / play restructure.
  async redirects() {
    return [
      { source: "/code", destination: "/work", permanent: true },
      { source: "/product", destination: "/work", permanent: true },
      { source: "/product/:slug", destination: "/work/:slug", permanent: true },
      { source: "/hobbies", destination: "/play", permanent: true },
    ];
  },
};

export default nextConfig;
