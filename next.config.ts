import type { NextConfig } from "next";
import { securityHeaders } from "./security-headers.mjs";

// `next build` produces a fully static site in out/ for Cloudflare Workers Static Assets.
// Static export cannot send headers, so in production they live in public/_headers, which
// scripts/write-headers.mjs generates from security-headers.mjs before every build.
// `next dev` still sends the same headers here, so the CSP can be tested locally.
const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  ...(isDev
    ? {
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders({ dev: true }) }];
        },
      }
    : { output: "export" as const }),
};

export default nextConfig;
