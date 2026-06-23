import { NextResponse } from 'next/server'
import { readData, writeData } from '@/lib/data'
import { verifyToken, COOKIE_NAME } from '@/lib/auth'
import { cookies } from 'next/headers'

export async function GET() {
  const data = await readData()
  return NextResponse.json(data)
}

export async function PUT(req: Request) {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  if (!token || !(await verifyToken(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await req.json()
  await writeData(body)
  return NextResponse.json({ ok: true })
}
