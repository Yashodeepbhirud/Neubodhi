/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  output: "export",  // important for static export
  distDir: "build"   // matches your workflow output_location
};

export default nextConfig;
