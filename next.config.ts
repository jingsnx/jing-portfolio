import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
