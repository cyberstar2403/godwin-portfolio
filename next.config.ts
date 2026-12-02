import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.PORTFOLIO_BASE_PATH || "",
  trailingSlash: true,
};

export default nextConfig;
