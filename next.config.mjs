/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  distDir: "build",   // matches your workflow output_location

  ...(process.env.NODE_ENV === "production"
    ? {
        output: "export",
        images: {
          unoptimized: true,
        },
      }
    : {}),

}

export default nextConfig;
