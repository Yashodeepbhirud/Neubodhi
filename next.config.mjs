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
  reactCompiler: true,

  // Enable static export ONLY for production builds
  ...(isProd && {
    output: "export",
  }),

  images: {
    unoptimized: true,
  },

  distDir: "build",
};

export default nextConfig;

