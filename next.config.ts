import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    SOCKET_PORT: process.env.SOCKET_PORT,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
