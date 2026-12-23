/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  async rewrites() {
  return [{ source: "/api/:path*", destination: `${process.env.SERVER_URL}/api/:path*` }];
},
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
