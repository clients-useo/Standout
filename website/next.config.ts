import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Security headers on every response (HSTS only takes effect over HTTPS).
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
        ],
      },
    ]
  },
  // three ships modern ESM; let Next transpile drei/fiber cleanly.
  transpilePackages: ['three'],
  // Service pages that were renamed, merged or removed.
  async redirects() {
    return [
      { source: '/services/email-campaigns', destination: '/services/email-linkedin-marketing', permanent: true },
      { source: '/services/content-creation', destination: '/services/photography-video', permanent: true },
      { source: '/services/landing-pages', destination: '/#services', permanent: true },
    ]
  },
}

export default nextConfig
