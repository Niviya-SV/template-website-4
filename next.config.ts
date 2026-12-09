import type { NextConfig } from "next";

// On GitHub Pages a project site lives at https://USER.github.io/REPO/.
// The deploy workflow sets NEXT_PUBLIC_BASE_PATH to "/REPO". Locally it is empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
