import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Proxy ke vibr-api di dev supaya cookie SameSite bisa kerja seamless.
  // Di production, pakai env NEXT_PUBLIC_API_URL dan panggil langsung.
  async rewrites() {
    return [
      {
        source: '/api/backend/:path*',
        destination: `${process.env.API_BASE_URL ?? 'http://localhost:3100/api'}/:path*`,
      },
    ];
  },
};

export default nextConfig;
