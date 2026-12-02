import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The repo root has its own package-lock.json; keep Next.js rooted in web/.
  turbopack: { root: __dirname },
  // Old single-page links used hashes (#/about). Hashes never reach the server,
  // so those are handled client-side in components/LegacyHashRedirect.tsx.
};

export default nextConfig;
