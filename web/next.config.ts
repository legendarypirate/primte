import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old single-page links used hashes (#/about). Hashes never reach the server,
  // so those are handled client-side in components/LegacyHashRedirect.tsx.
};

export default nextConfig;
