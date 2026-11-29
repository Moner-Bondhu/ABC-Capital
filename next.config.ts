import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static site for Cloudflare Pages: `next build` writes plain files to out/.
  output: "export",
  images: { unoptimized: true },
  // Stop `next dev` from generating AGENTS.md (instructions for AI coding agents).
  agentRules: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
