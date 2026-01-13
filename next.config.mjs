/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,  // your existing React compiler setting
  distDir: 'build'      // matches workflow output_location
};

export default nextConfig;
