export const metadata = {
  title: 'くるくるダミー',
  description: 'くるくる × SLP連携 実証実験用ダミーシステム',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
