import type { NextConfig } from "next";

// Set for GitHub Pages, where the site lives below /<repository>/.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const config: NextConfig = {
  // "next start" serves local builds and cannot serve an export.
  output: basePath ? "export" : undefined,
  basePath,
  images: { unoptimized: true },
  // The landing page is its own project; the repository root is not part of it.
  turbopack: { root: __dirname },
  poweredByHeader: false,
};

export default config;
