/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  output: 'export',  // ensures static export
  distDir: 'build',  // folder used in workflow
};

export default nextConfig;
