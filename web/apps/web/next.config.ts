import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@workspace/ui"],
  async rewrites() {
    const apiOrigin = process.env.API_URL?.replace(/\/+$/, "")
      ?? (process.env.NODE_ENV === "development" ? "http://localhost:5000" : undefined)

    if (!apiOrigin) {
      return []
    }

    return [
      {
        source: "/api/v1/:path*",
        destination: `${apiOrigin}/api/v1/:path*`,
      },
      {
        source: "/api/auth/:path*",
        destination: `${apiOrigin}/api/auth/:path*`,
      },
    ]
  },
}

export default nextConfig
