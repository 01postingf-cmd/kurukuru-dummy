// src/app/api/integration/verify-token/route.ts
import { NextRequest, NextResponse } from 'next/server'

const DUMMY_TOKEN = 'dummy-token-1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab'
const DUMMY_SHARE_TOKEN = 'dummy-share-token-abc123' // /shared/[token] のtoken部分

export async function POST(request: NextRequest) {
  const { token } = await request.json()

  if (token !== DUMMY_TOKEN) {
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
