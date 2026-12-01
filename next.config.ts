import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cache-brain.netlify.app",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "npmjs.org",
        pathname: "**",
      },
    ],
  },

};

export default nextConfig;
