import type { NextConfig } from "next";
import path from 'path';

const nextConfig: NextConfig = {
  /* config options here */
    turbopack: {
        // Set root to the parent directory, or a specific path
        root: path.join(__dirname, '..'),
    },
};

export default nextConfig;
