import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  //  untuk image
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/storage/**",
      },
    ],
  },
};

export default nextConfig;
