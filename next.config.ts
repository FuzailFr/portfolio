import type { NextConfig } from "next";

const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com https://vitals.vercel-insights.com https://static.cloudflareinsights.com;
  style-src 'self' 'unsafe-inline';
  img-src 'self' blob: data: https://avatars.githubusercontent.com;
  font-src 'self' data:;
  connect-src 'self' https://api.github.com https://vitals.vercel-insights.com https://va.vercel-scripts.com https://cloudflareinsights.com;
  frame-ancestors 'none';
  form-action 'self';
  base-uri 'self';
`.replace(/\s{2,}/g, " ").trim();

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Content Security Policy (CSP) untuk mencegah XSS & injeksi skrip berbahaya
          { key: "Content-Security-Policy", value: ContentSecurityPolicy },
          // Cegah browser menebak MIME type dari konten respons.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Tolak embedding halaman ini di iframe dari domain lain (Clickjacking protection).
          { key: "X-Frame-Options", value: "DENY" },
          // Kirim full URL hanya ke same-origin; ke cross-origin hanya origin saja.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Batasi akses ke sensor, kamera, mikrofon, dan geolokasi.
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          // Paksa browser menggunakan koneksi aman HTTPS dengan HSTS preload
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          // Akselerasi DNS prefetching untuk performa tautan eksternal
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
    ];
  },
};

export default nextConfig;
