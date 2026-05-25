import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.fulcrumapp.com',
        pathname: '/wp-content/uploads/**',
      },
    ],
  },
  env: {
    NEXT_PUBLIC_CLAUDE_DESKTOP_PROJECT_URL:
      process.env.CLAUDE_DESKTOP_PROJECT_URL ?? '',
    NEXT_PUBLIC_N8N_ENVIRONMENT_URL: process.env.N8N_ENVIRONMENT_URL ?? '',
  },
  async redirects() {
    return [
      { source: '/assets', destination: '/catalog', permanent: true },
      { source: '/assets/:id', destination: '/catalog/:id', permanent: true },
    ];
  },
};

export default nextConfig;
