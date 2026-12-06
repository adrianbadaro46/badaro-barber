import type { NextConfig } from "next";

const isCloudflarePages = process.env.CF_PAGES === "1" || process.env.STATIC_EXPORT === "1";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  // Cloudflare Pages serves static files; Docker/Node uses standalone.
  output: isCloudflarePages ? "export" : "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  images: {
    // Static export (Cloudflare Pages) does not support Next.js image optimization.
    unoptimized: isCloudflarePages,
    formats: ["image/avif", "image/webp"],
    qualities: [70, 78, 85, 90],
  },
  // headers() is not supported with `output: "export"`.
  // For Cloudflare Pages, security headers are defined in public/_headers.
  ...(isCloudflarePages
    ? {}
    : {
        async headers() {
          return [
            {
              source: "/(.*)",
              headers: securityHeaders,
            },
          ];
        },
      }),
};

export default nextConfig;
