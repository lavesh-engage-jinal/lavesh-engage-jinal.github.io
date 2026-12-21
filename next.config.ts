import type { NextConfig } from "next";

// The site is served from the root of https://lavesh-engage-jinal.github.io/.
// Set NEXT_PUBLIC_BASE_PATH only if it is ever moved under a sub-path.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Static HTML export for GitHub Pages.
  // (Cache Components and Partial Prefetching are not supported with static exports.)
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
