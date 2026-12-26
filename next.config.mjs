/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  typescript: {
    ignoreBuildErrors: process.env.NEXT_SKIP_BUILD_TYPECHECK === '1',
  },
  // Security & static asset cache headers
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
      ],
    },
    {
      source: '/((?!_next/static/).+\\.(?:svg|png|jpg|jpeg|ico|woff|woff2|ttf|eot))',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400',
        },
      ],
    },
  ],
};

export default nextConfig;
