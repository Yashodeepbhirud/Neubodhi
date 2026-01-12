/* @type {import('next').NextConfig} 
const nextConfig = {
  reactCompiler: true,
  output: 'export',  // ensures static export
  distDir: 'build',  // folder used in workflow
};

export default nextConfig;*/

/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";

const nextConfig = {
  reactCompiler: true,       // keep your existing setting
  //output: 'export',          // important for static export
  distDir: 'build',          // output folder matches Azure output_location
};

export default nextConfig;
