import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Project pages read these files on the server.
  outputFileTracingIncludes: { "/*": ["./content/**/*"] },
  cacheComponents: true,
  partialPrefetching: true,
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
