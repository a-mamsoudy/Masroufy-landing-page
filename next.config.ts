import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Each language has its own address (/en, /fr, /ar); the bare domain opens English
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
};

export default nextConfig;
