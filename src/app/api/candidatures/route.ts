import { NextRequest, NextResponse } from 'next/server'
import { readData, writeData } from '@/lib/data'
import { verifyToken, COOKIE_NAME } from '@/lib/auth'
import type { Application } from '@/lib/types'

export async function GET(req: NextRequest) {
  const token = req.cookies.get(COOKIE_NAME)?.value
  if (!token || !(await verifyToken(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const data = await readData()
  return NextResponse.json(data.applications ?? [])
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const application: Application = {
    id: 'a' + Date.now(),
    name: body.name ?? '',
    email: body.email ?? '',
    phone: body.phone ?? '',
    program: body.program ?? '',
    format: body.format ?? '',
    level: body.level ?? '',
    city: body.city ?? '',
    portfolio: body.portfolio ?? '',
    motivation: body.motivation ?? '',
    date: new Date().toISOString().slice(0, 10),
    status: 'new',
  }
  const data = await readData()
  data.applications = [application, ...(data.applications ?? [])]
  await writeData(data)
  return NextResponse.json(application, { status: 201 })
}

export async function PATCH(req: NextRequest) {
  const token = req.cookies.get(COOKIE_NAME)?.value
  if (!token || !(await verifyToken(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const { id, status } = await req.json()
  const data = await readData()
  const app = data.applications?.find(a => a.id === id)
  if (!app) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  app.status = status
  await writeData(data)
  return NextResponse.json(app)
}
