import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const appHost = (() => {
  try {
    if (process.env.APP_URL) {
      return new URL(process.env.APP_URL).hostname;
    }
  } catch {
    // ignore invalid URL
  }
  return null;
})();

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "*.run.app",
    "*.europe-west1.run.app",
    "*.us-central1.run.app",
    "localhost",
    "127.0.0.1",
    ...(appHost ? [appHost] : []),
  ],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/admin/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ];
  },
};

export default createNextIntlPlugin('./src/i18n/request.ts')(nextConfig);
