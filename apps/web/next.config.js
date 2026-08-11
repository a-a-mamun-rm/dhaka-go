/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'maps.googleapis.com' },
      { protocol: 'https', hostname: 'tile.openstreetmap.org' },
      { protocol: 'https', hostname: 'api.dhakago.app' },
    ],
  },
  i18n: {
    locales: ['en', 'bn'],
    defaultLocale: 'en',
  },
  async headers() {
    return [
      {
        source: '/:path*{.js,.css}',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
};

export default nextConfig;
