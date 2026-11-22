import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Poster / gallery images are served from /public, so no remote hosts are needed.
  },
};

export default nextConfig;
