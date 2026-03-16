// next.config.mjs
const SLP_DOMAIN = process.env.SLP_DOMAIN || 'https://smile-life-project.web.app'

const nextConfig = {
  async headers() {
    return [
      {
        // 通常ページ：X-Frame-Options で iframe禁止
        source: '/((?!shared).*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ]
      },
      {
        // /shared/* のみ：SLPからのiframeを許可
        source: '/shared/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: `frame-ancestors ${SLP_DOMAIN}` },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ]
      },
      {
        // /api/integration/* のみ：SLPからのCORSを許可
        source: '/api/integration/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: SLP_DOMAIN },
          { key: 'Access-Control-Allow-Methods', value: 'POST, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type' },
        ]
      },
    ]
  },
}

export default nextConfig
