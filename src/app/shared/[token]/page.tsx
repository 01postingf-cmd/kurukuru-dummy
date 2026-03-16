// src/app/shared/[token]/page.tsx

interface PageProps {
  params: Promise<{ token: string }>
}

export default async function SharedDashboard({ params }: PageProps) {
  const { token } = await params

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <h1 style={{ color: '#333', marginBottom: '20px' }}>くるくる ダミーダッシュボード</h1>
      <p style={{ color: '#666' }}>shareToken: <code style={{ background: '#e0e0e0', padding: '4px 8px', borderRadius: '4px' }}>{token}</code></p>

      <p style={{ color: 'green', marginTop: '20px', fontSize: '18px', fontWeight: 'bold' }}>
        ✓ iframeで正しく表示されています
      </p>

      <div style={{ marginTop: '40px', background: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: '#333', marginBottom: '16px' }}>ダミーデータ</h2>
        <p style={{ margin: '8px 0' }}>📊 QR読み込み回数: <strong>123件</strong></p>
        <p style={{ margin: '8px 0' }}>📈 CTA率: <strong>45%</strong></p>
        <p style={{ margin: '8px 0' }}>👥 ユニークユーザー: <strong>89人</strong></p>
      </div>

      <div style={{ marginTop: '24px', background: '#e8f5e9', padding: '16px', borderRadius: '8px', border: '1px solid #4caf50' }}>
        <p style={{ margin: 0, color: '#2e7d32' }}>
          🎉 連携テスト成功！このページがSLP内のiframeに表示されていれば、CORS・CSP設定は正しく機能しています。
        </p>
      </div>
    </div>
  )
}
