import createNextIntlPlugin from 'next-intl/plugin';
import path from 'path';
import { fileURLToPath } from 'url';
import type { NextConfig } from 'next';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const IMMUTABLE_CACHE = [
  {
    key: 'Cache-Control',
    value: 'public, max-age=31536000, immutable',
  },
];

const NO_INDEX_HEADERS = [
  {
    key: 'X-Robots-Tag',
    value: 'noindex, nofollow, noarchive',
  },
];

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  // Emit <title>, meta description, canonical, hreflang, and Open Graph tags directly inside <head>
  // for all crawlers, link-preview scrapers (WhatsApp/Facebook/X), and audit tools (zero streamed S:0 head).
  htmlLimitedBots: /.*/,
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  experimental: {
    optimizePackageImports: [
      'lucide-react',
      'react-icons',
      'framer-motion',
      '@radix-ui/react-tooltip',
    ],
  },
  async headers() {
    return [
      { source: '/videos/:path*', headers: IMMUTABLE_CACHE },
      { source: '/models/:path*', headers: IMMUTABLE_CACHE },
      { source: '/images/:path*', headers: IMMUTABLE_CACHE },
      { source: '/loading.webp', headers: IMMUTABLE_CACHE },
      { source: '/loading.gif', headers: IMMUTABLE_CACHE },
      { source: '/logo.png', headers: IMMUTABLE_CACHE },
      { source: '/logo2.png', headers: IMMUTABLE_CACHE },
      { source: '/baridimob.png', headers: IMMUTABLE_CACHE },
      { source: '/og-salondztech.png', headers: IMMUTABLE_CACHE },
      { source: '/download/:path*', headers: IMMUTABLE_CACHE },
      { source: '/aylora-contract', headers: NO_INDEX_HEADERS },
      { source: '/:locale/aylora-contract', headers: NO_INDEX_HEADERS },
      { source: '/:locale/aylora-contract/signed/:path*', headers: NO_INDEX_HEADERS },
      { source: '/api/aylora-contract/:path*', headers: NO_INDEX_HEADERS },
    ];
  },
};

export default withNextIntl(nextConfig);
