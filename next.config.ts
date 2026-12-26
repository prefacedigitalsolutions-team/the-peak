import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/peak-img/:path*",
        destination: "https://www.peak.unicominfosol.com/storage/seed/:path*",
      },
    ];
  },
};

export default nextConfig;