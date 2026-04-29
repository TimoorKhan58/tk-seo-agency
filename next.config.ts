import type { NextConfig } from "next";

function hostRedirects() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? "https://timoordigital.com";
  try {
    const url = new URL(raw);
    const host = url.hostname.toLowerCase();
    const apex = host.startsWith("www.") ? host.slice(4) : host;
    const origin = url.origin.replace(/\/$/, "");

    if (host.startsWith("www.")) {
      return [
        {
          source: "/:path*",
          has: [{ type: "host" as const, value: apex }],
          destination: `${origin}/:path*`,
          permanent: true,
        },
      ];
    }

    return [
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: `www.${apex}` }],
        destination: `${origin}/:path*`,
        permanent: true,
      },
    ];
  } catch {
    return [];
  }
}

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return hostRedirects();
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
