// src/app/api/integration/issue-token/route.ts
import { NextResponse } from 'next/server'

// ダミー用固定値
const DUMMY_TOKEN = 'dummy-token-1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab'

export async function POST() {
  const DUMMY_EXPIRES = new Date(Date.now() + 10 * 60 * 1000).toISOString()

  return NextResponse.json({
    token: DUMMY_TOKEN,
    expiresAt: DUMMY_EXPIRES,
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
