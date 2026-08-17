import type { NextConfig } from "next";

const isGithubActions =
  process.env.GITHUB_ACTIONS === "true" ||
  process.env.DEPLOY_TARGET === "gh-pages";

// When building for GitHub Pages, use the repository subpath unless a custom domain is configured.
const basePath = isGithubActions
  ? "/essencea-salon"
  : (process.env.NEXT_PUBLIC_BASE_PATH || "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
