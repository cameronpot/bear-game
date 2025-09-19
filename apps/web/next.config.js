/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  transpilePackages: ["@bear-game/ui", "@bear-game/types", "@bear-game/config"],
}

module.exports = nextConfig
