import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "utsav-media.gumlet.io" },
      { protocol: "https", hostname: "d3k1i85mml78tf.cloudfront.net" },
    ],
  },
};

export default nextConfig;
