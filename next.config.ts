import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    minimumCacheTTL: 6, // Sets the cache to 1 minute
  },
};

export default nextConfig;
