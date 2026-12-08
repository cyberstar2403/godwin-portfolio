import type { NextConfig } from "next";

const basePath = process.env.PORTFOLIO_BASE_PATH || "";
const nextConfig: NextConfig = {
  basePath,
  env: { NEXT_PUBLIC_PORTFOLIO_BASE_PATH: basePath },
  trailingSlash: true,
};

export default nextConfig;
