export default function Home() {
  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ color: '#333' }}>くるくる ダミーシステム</h1>
      <p style={{ color: '#666', marginBottom: '32px' }}>くるくる × SLP連携 実証実験用</p>

      <div style={{ background: '#f5f5f5', padding: '24px', borderRadius: '12px', marginBottom: '24px' }}>
        <h2 style={{ marginTop: 0 }}>APIエンドポイント</h2>

        <div style={{ marginBottom: '16px' }}>
          <h3>POST /api/integration/issue-token</h3>
          <p>トークン発行（固定値を返却）</p>
          <pre style={{ background: '#e0e0e0', padding: '12px', borderRadius: '6px', overflow: 'auto' }}>
{`// Response
{
  "token": "dummy-token-1234567890abcdef...",
  "expiresAt": "2026-03-16T12:00:00.000Z"
}`}
          </pre>
        </div>

        <div>
          <h3>POST /api/integration/verify-token</h3>
          <p>トークン検証</p>
          <pre style={{ background: '#e0e0e0', padding: '12px', borderRadius: '6px', overflow: 'auto' }}>
{`// Request
{ "token": "dummy-token-..." }

// Success Response
{ "success": true, "shareToken": "dummy-share-token-abc123" }

// Error Response
{ "success": false, "error": "TOKEN_INVALID" }`}
          </pre>
        </div>
      </div>

      <div style={{ background: '#e3f2fd', padding: '24px', borderRadius: '12px' }}>
        <h2 style={{ marginTop: 0 }}>ダッシュボードページ</h2>
        <p>
          <a href="/shared/dummy-share-token-abc123" style={{ color: '#1976d2' }}>
            /shared/dummy-share-token-abc123
          </a>
        </p>
        <p style={{ color: '#666', fontSize: '14px' }}>
          ※ このページはSLPドメインからのiframeでのみ表示可能です
        </p>
      </div>
    </div>
  )
}
