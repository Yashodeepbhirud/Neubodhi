/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  output: 'standalone',   // enable SSR / serverless functions
  distDir: '.next',       // default Next.js build folder for Azure
  images: {
    unoptimized: true
  }
};

export default nextConfig;
