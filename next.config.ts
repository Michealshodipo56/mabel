import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/services', destination: '/gallery', permanent: true },
      { source: '/services/:slug', destination: '/gallery?category=:slug', permanent: true },
      { source: '/book', destination: '/contact', permanent: true },
    ];
  },
};
export default nextConfig;
