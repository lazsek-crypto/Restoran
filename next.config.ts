import type { NextConfig } from 'next';

const permissions = (geolocation: string) => ({
  key: 'Permissions-Policy',
  value: `camera=(), microphone=(), geolocation=${geolocation}, interest-cohort=()`,
});

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [95],
    // Phone-class widths first: with a desktop-only list a phone downloads a desktop image.
    deviceSizes: [360, 414, 640, 750, 828, 1080, 1200, 1600, 1920, 2560],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
          permissions('()'),
        ],
      },
      // The last matching rule wins: only these two screens may ask for GPS.
      ...['/vozac', '/meni'].map((source) => ({ source, headers: [permissions('(self)')] })),
      // The pages are what Google should show, not the files.
      { source: '/:file(atrium-.+\\.pdf|atrium-meni-print\\.html)', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ];
  },
};

export default nextConfig;
