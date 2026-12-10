import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Generate a fully static site (needed for GitHub Pages)
  output: "export",
  // Must match the GitHub repository name
  basePath: "/cv-site",
  images: {
    // The default image optimizer needs a server, so we disable it
    unoptimized: true,
  },
};

export default nextConfig;