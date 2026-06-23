import { NextRequest, NextResponse } from 'next/server'
import { checkPassword, createToken, COOKIE_NAME } from '@/lib/auth'

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({})) as { password?: string }
  const { password } = body

  if (!password || !checkPassword(password)) {
    return NextResponse.json({ error: 'Mot de passe incorrect.' }, { status: 401 })
  }

  const token = await createToken()
  const res = NextResponse.json({ ok: true })

  res.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 12, // 12h
    secure: process.env.NODE_ENV === 'production',
  })

  return res
}
