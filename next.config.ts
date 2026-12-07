import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Local SVG covers are served through next/image, so SVG must be allowed.
  // The CSP keeps served SVGs inert (no scripts, sandboxed).
  images: {
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
