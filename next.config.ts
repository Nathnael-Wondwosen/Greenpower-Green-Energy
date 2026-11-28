import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        // The old combined specialty page was split into separate product lines.
        source: "/products/pulses-spices-coffee-gums",
        destination: "/products",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
