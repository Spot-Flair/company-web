import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400, // 31 days: the stock pictures never change
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" }, { protocol: "https", hostname: "images.pexels.com", pathname: "/photos/**" }, { protocol: "https", hostname: "images.pexels.com", pathname: "/videos/**" }],
  },
  // Stock videos are passed through this site, so visitors get no third-party cookies.
  async rewrites() {
    return [{ source: "/media/video/:path*", destination: "https://videos.pexels.com/video-files/:path*" }];
  },
  // The stylesheets are small, so they ship inside the HTML instead of blocking the first paint.
  experimental: { inlineCss: true },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
