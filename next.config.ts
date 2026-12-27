import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  ...(process.env.DSS_STATIC_EXPORT === "1" ? { output: "export" } : {}),
  // Don't let `next dev` write AGENTS.md into the repo.
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    // Serve pre-sized local artwork and portraits directly on Cloudflare.
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "framerusercontent.com", pathname: "/images/**" }],
  },
};

export default nextConfig;
