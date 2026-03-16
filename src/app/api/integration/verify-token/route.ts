// src/app/api/integration/verify-token/route.ts
import { NextRequest, NextResponse } from 'next/server'

const DUMMY_SHARE_TOKEN = 'dummy-share-token-abc123' // /shared/[token] のtoken部分

export async function POST(request: NextRequest) {
  const { token } = await request.json()

  // dummy-token- で始まるトークンは全て有効とする（ダミー実装）
  if (!token || !token.startsWith('dummy-token-')) {
    return NextResponse.json({
      success: false,
      error: 'TOKEN_INVALID'
    })
  }

  return NextResponse.json({
    success: true,
    shareToken: DUMMY_SHARE_TOKEN
  })
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': process.env.SLP_DOMAIN || '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    }
  })
}
