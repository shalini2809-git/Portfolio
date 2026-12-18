/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/Portfolio",
  assetPrefix: "/Portfolio",
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  transpilePackages: ["three"],
};

module.exports = nextConfig;
