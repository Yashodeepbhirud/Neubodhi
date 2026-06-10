// import { dirname } from 'path';
// import { fileURLToPath } from 'url';

// const __dirname = dirname(fileURLToPath(import.meta.url));

// function getCdnRemotePattern() {
//   const cdnUrl = process.env.NEXT_PUBLIC_CDN_URL?.trim();
//   if (!cdnUrl) return [];

//   try {
//     const { protocol, hostname } = new URL(cdnUrl);
//     return [
//       {
//         protocol: protocol.replace(':', ''),
//         hostname,
//         pathname: '/**',
//       },
//     ];
//   } catch {
//     return [];
//   }
// }

// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactCompiler: true,
//   output: 'standalone',
//   distDir: '.next',
//   images: {
//     formats: ['image/avif', 'image/webp'],
//     minimumCacheTTL: 2678400,
//     deviceSizes: [640, 750, 828, 1080, 1200, 1920],
//     imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 500, 640],
//     remotePatterns: getCdnRemotePattern(),
//   },
//   turbopack: {
//     root: __dirname,
//   },
//   async redirects() {
//     return [
//       { source: '/projects', destination: '/products', permanent: true },
//       { source: '/projects/:path*', destination: '/products/:path*', permanent: true },
//       { source: '/securewatch', destination: '/products/securewatch', permanent: true },
//       { source: '/products/psim', destination: '/products/securewatch', permanent: true },
//       { source: '/psim', destination: '/products/securewatch', permanent: true },
//       { source: '/digital-twin', destination: '/products/digital-twin', permanent: true },
//       { source: '/neurogen', destination: '/products/neurogen', permanent: true },
//       { source: '/gbas', destination: '/products/gbas', permanent: true },
//       { source: '/retrofitting', destination: '/products/retrofitting', permanent: true },
//       { source: '/iocl', destination: '/products/aldds', permanent: true },
//       { source: '/products/iocl', destination: '/products/aldds', permanent: true },
//       { source: '/products/features', destination: '/products', permanent: true },
//       { source: '/products/helpdesk', destination: '/products', permanent: true },
//       { source: '/products/pricing', destination: '/products', permanent: true },
//       { source: '/products/support', destination: '/products', permanent: true },
//     ];
//   },
// };

// export default nextConfig;




import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

function getCdnRemotePattern() {
  const cdnUrl = process.env.NEXT_PUBLIC_CDN_URL?.trim();
  if (!cdnUrl) return [];

  try {
    const { protocol, hostname } = new URL(cdnUrl);
    return [
      {
        protocol: protocol.replace(':', ''),
        hostname,
        pathname: '/**',
      },
    ];
  } catch {
    return [];
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  // Static Export for Azure SWA Free Plan
  output: 'export',

  images: {
    unoptimized: true,
    remotePatterns: getCdnRemotePattern(),
  },

  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
