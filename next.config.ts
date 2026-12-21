import type { NextConfig } from "next";

// GitHub Pages serves this site from /engagement-invite, so the build sets
// NEXT_PUBLIC_BASE_PATH=/engagement-invite. Locally it stays empty.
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
