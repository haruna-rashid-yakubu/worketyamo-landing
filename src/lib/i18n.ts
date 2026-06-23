import type { BilingualString, Lang } from './types'

export function t(field: BilingualString | undefined, lang: Lang): string {
  if (!field) return ''
  return field[lang] ?? field.fr ?? ''
}

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
