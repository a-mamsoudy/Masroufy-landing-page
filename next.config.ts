import type { NextConfig } from "next";

// `npm run build` writes a static site to out/ (plain HTML, CSS, JS and fonts) to upload to the
// OVH web hosting. The bare domain is sent to a language by public/index.html in production,
// and by this redirect in `npm run dev`, which has no static export.
const nextConfig: NextConfig =
  process.env.NODE_ENV === "development"
    ? {
        async redirects() {
          return [{ source: "/", destination: "/en", permanent: false }];
        },
      }
    : {
        output: "export",
        trailingSlash: true, // /fr/ is the folder fr/index.html, which Apache serves as is
      };

export default nextConfig;
