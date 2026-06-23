import type { Metadata } from 'next'
import { getArticles } from '@/lib/data'
import ActualitesClient from './ActualitesClient'

export const metadata: Metadata = {
  title: 'Actualités',
  description: 'Actualités tech, conseils de carrière et retours d\'expérience de l\'équipe Worketyamo. Développement web, cloud, certifications AWS et vie de l\'académie.',
  alternates: { canonical: 'https://worketyamo.com/actualites' },
  openGraph: { url: 'https://worketyamo.com/actualites', title: 'Actualités | Worketyamo', description: 'Blog tech et actualités de l\'académie IT Worketyamo.' },
}

export default async function ActualitesPage() {
  const articles = await getArticles()
  return <ActualitesClient articles={articles} />
}
