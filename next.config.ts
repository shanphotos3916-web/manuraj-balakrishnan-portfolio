import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Allow a high-quality encode for the hero portrait (Next 16 only permits 75 by default).
    qualities: [75, 90],
  },
  poweredByHeader: false,
};

export default nextConfig;
