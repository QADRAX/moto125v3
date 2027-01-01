const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ["@moto125/ui"],
  serverExternalPackages: [
    "@moto125/content-cache",
    "@moto125/content-cache-worker",
    "@moto125/content-cache-core",
    "@moto125/api-client",
  ],
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async rewrites() {
    return [
      {
        source: "/sitemap/:id.xml",
        destination: "/sitemaps/:id",
      },
    ];
  },
};

export default config;
