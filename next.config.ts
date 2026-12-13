import type { NextConfig } from "next";
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  distDir: process.env.NEXT_PUBLIC_BASE_PATH ? "pages-out" : ".next",
  images: { unoptimized: true },
  devIndicators: false,
};
export default config;
