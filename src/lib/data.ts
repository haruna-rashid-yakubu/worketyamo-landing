import type { WktData } from './types'

interface WktKV {
  get(key: string): Promise<string | null>
  put(key: string, value: string, opts?: object): Promise<void>
}

declare global {
  interface CloudflareEnv {
    WKT_DATA: WktKV
  }
}

async function _read(): Promise<WktData> {
  if (process.env.NODE_ENV === 'development') {
    const fs = (await import('fs')).default
    const path = (await import('path')).default
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data/wkt-data.json'), 'utf-8'))
  }
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare')
    const { env } = await getCloudflareContext({ async: true })
    const raw = await env.WKT_DATA.get('site')
    if (raw) return JSON.parse(raw)
  } catch {}
  const { default: seed } = await import('../../data/wkt-data.json')
  return seed as unknown as WktData
}

async function _write(data: WktData): Promise<void> {
  if (process.env.NODE_ENV === 'development') {
    const fs = (await import('fs')).default
    const path = (await import('path')).default
    fs.writeFileSync(path.join(process.cwd(), 'data/wkt-data.json'), JSON.stringify(data, null, 2), 'utf-8')
    return
  }
  const { getCloudflareContext } = await import('@opennextjs/cloudflare')
  const { env } = await getCloudflareContext({ async: true })
  await env.WKT_DATA.put('site', JSON.stringify(data))
}

export async function readData(): Promise<WktData> { return _read() }
export async function writeData(data: WktData): Promise<void> { return _write(data) }

export async function getPrograms() { return (await _read()).programs }
export async function getProgram(slug: string) { return (await _read()).programs.find(p => p.slug === slug) ?? null }
export async function getArticles() { return (await _read()).articles }
export async function getArticle(slug: string) { return (await _read()).articles.find(a => a.slug === slug) ?? null }
export async function getApplications() { return (await _read()).applications ?? [] }
