import type { MetadataRoute } from 'next'
import { getPrograms, getArticles } from '@/lib/data'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://worketyamo.com'
  const programs = await getPrograms()
  const articles = await getArticles()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/programmes`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/parcours`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/actualites`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/temoignages`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/a-propos`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/faq`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/candidature`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
  ]

  const programRoutes: MetadataRoute.Sitemap = programs.map(p => ({
    url: `${base}/programmes/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const articleRoutes: MetadataRoute.Sitemap = articles.map(a => ({
    url: `${base}/actualites/${a.slug}`,
    lastModified: new Date(),
    changeFrequency: 'never',
    priority: 0.7,
  }))

  return [...staticRoutes, ...programRoutes, ...articleRoutes]
}
