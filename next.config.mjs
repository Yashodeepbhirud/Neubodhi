import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const CDN_REMOTE_PATTERN = {
  protocol: 'https',
  hostname: 'userimages123.blob.core.windows.net',
  pathname: '/neubodhi-media/**',
};

function getCdnRemotePatterns() {
  const patterns = [CDN_REMOTE_PATTERN];
  const cdnUrl = process.env.NEXT_PUBLIC_CDN_URL?.trim();
  if (!cdnUrl) return patterns;

  try {
    const { protocol, hostname, pathname } = new URL(cdnUrl);
    const prefix = pathname.replace(/\/$/, '') || '';
    const fromEnv = {
      protocol: protocol.replace(':', ''),
      hostname,
      pathname: `${prefix}/**`,
    };
    if (fromEnv.hostname !== CDN_REMOTE_PATTERN.hostname) {
      patterns.push(fromEnv);
    }
  } catch {
    // keep hardcoded production CDN pattern
  }

  return patterns;
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  output: 'standalone',
  distDir: '.next',
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2678400,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 500, 640],
    remotePatterns: getCdnRemotePatterns(),
  },
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.neubodhi.in' }],
        destination: 'https://neubodhi.in/:path*',
        permanent: true,
      },
      { source: '/projects', destination: '/products', permanent: true },
      { source: '/projects/:path*', destination: '/products/:path*', permanent: true },
      { source: '/securewatch', destination: '/products/securewatch', permanent: true },
      { source: '/products/psim', destination: '/products/securewatch', permanent: true },
      { source: '/psim', destination: '/products/securewatch', permanent: true },
      { source: '/digital-twin', destination: '/products/digital-twin', permanent: true },
      { source: '/neurogen', destination: '/products/neurogen', permanent: true },
      { source: '/gbas', destination: '/products/gbas', permanent: true },
      { source: '/retrofitting', destination: '/products/retrofitting', permanent: true },
      { source: '/iocl', destination: '/products/aldds', permanent: true },
      { source: '/products/iocl', destination: '/products/aldds', permanent: true },
      { source: '/products/features', destination: '/products', permanent: true },
      { source: '/products/helpdesk', destination: '/products', permanent: true },
      { source: '/products/pricing', destination: '/products', permanent: true },
      { source: '/products/support', destination: '/products', permanent: true },
    ];
  },
};

export default nextConfig;
