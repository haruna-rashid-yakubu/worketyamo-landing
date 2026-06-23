import { NextRequest, NextResponse } from 'next/server'
import { readData, writeData } from '@/lib/data'
import { verifyToken, COOKIE_NAME } from '@/lib/auth'

const ALLOWED = ['stats', 'programs', 'articles', 'testimonials', 'team', 'faq', 'careers', 'casestudies', 'site']

export async function GET(req: NextRequest, { params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params
  if (!ALLOWED.includes(collection)) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
  const data = await readData()
  return NextResponse.json((data as unknown as Record<string, unknown>)[collection])
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ collection: string }> }) {
  const token = req.cookies.get(COOKIE_NAME)?.value
  if (!token || !(await verifyToken(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const { collection } = await params
  if (!ALLOWED.includes(collection)) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
  const body = await req.json()
  const data = await readData()
  ;(data as unknown as Record<string, unknown>)[collection] = body
  await writeData(data)
  return NextResponse.json({ ok: true })
}
