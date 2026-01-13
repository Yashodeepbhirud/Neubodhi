/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,    // your existing React compiler setting
  //output: 'export',       // ensures static export for Azure Static Web Apps
  distDir: 'build',       // output folder matches workflow output_location
};

export default nextConfig;
