import type { NextConfig } from "next";

// Laptop scene assets are not content-hashed: rename the file when it changes.
const longCache = "public, max-age=2592000, stale-while-revalidate=86400";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:file(mac-noUv\\.glb|macbook-screen-texture\\.webp|keyboard-overlay\\.webp|blockwill-scroll\\.mp4)",
        headers: [{ key: "Cache-Control", value: longCache }],
      },
    ];
  },
};

export default nextConfig;
