/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'myivofrtdhotajywvdzo.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
    domains: ['localhost'],
    // Disable image optimization for Cloudflare Pages if needed
    unoptimized: process.env.CF_PAGES === '1',
  },
  // Enable static export for Cloudflare Pages if using static generation
  // output: process.env.CF_PAGES === '1' ? 'export' : undefined,
}

module.exports = nextConfig

