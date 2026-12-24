/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  poweredByHeader: true, // Intentionally left enabled for owasp_web banner detection
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // Intentionally omit CSP / HSTS / X-Frame-Options / X-Content-Type-Options
  // so owasp_web flags missing security headers in the authorized demo.
  async rewrites() {
    return [
      {
        source: "/.well-known/jwks.json",
        destination: "/api/well-known/jwks",
      },
    ];
  },
};

module.exports = nextConfig;
