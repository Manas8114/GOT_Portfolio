import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Pin the workspace root here; a lockfile in the home folder otherwise
    // makes Turbopack resolve and watch from outside this repo.
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
