/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  output: 'export',
  distDir: 'build',

  images: {
    unoptimized: true
  }
};

export default nextConfig;
