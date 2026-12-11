import type { NextConfig } from 'next';
import { withPayload } from '@payloadcms/next/withPayload';

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.lakxhya.in'
).replace(/\/+$/, '');

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.microlink.io',
      },
      {
        protocol: 'https',
        hostname: 'ik.imagekit.io',
      },
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  reactCompiler: true,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Link',
            value: `<${SITE_URL}/llms.txt>; rel="alternate"; type="text/plain"; title="LLMs Context", <${SITE_URL}/feed.xml>; rel="alternate"; type="application/rss+xml"; title="RSS Feed"`,
          },
        ],
      },
      {
        source: '/llms.txt',
        headers: [{ key: 'X-Robots-Tag', value: 'all' }],
      },
      {
        source: '/llms-full.txt',
        headers: [{ key: 'X-Robots-Tag', value: 'all' }],
      },
      {
        source: '/feed.xml',
        headers: [{ key: 'X-Robots-Tag', value: 'all' }],
      },
    ];
  },
};

export default withPayload(nextConfig);
