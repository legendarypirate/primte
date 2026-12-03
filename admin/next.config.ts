import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["react-leaflet", "leaflet"],
  // Old public-site URLs → the new website's routes.
  async redirects() {
    return [
      { source: "/membership", destination: "/gishuunchlel", permanent: true },
      { source: "/training", destination: "/surgalt", permanent: true },
    ];
  },
};

export default nextConfig;
