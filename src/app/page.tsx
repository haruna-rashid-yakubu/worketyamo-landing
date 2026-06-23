import type { Metadata } from 'next'
import { readData } from '@/lib/data'
import HomeClient from './HomeClient'

export const metadata: Metadata = {
  title: 'Worketyamo — Académie IT à Yaoundé',
  description: 'Formations intensives en Développement Web Fullstack et Cloud & DevOps à Yaoundé. Projets réels, certifications AWS, lien direct avec l\'emploi.',
  alternates: { canonical: 'https://worketyamo.com' },
  openGraph: { url: 'https://worketyamo.com', title: 'Worketyamo — Académie IT à Yaoundé', description: 'Formations intensives en Développement Web Fullstack et Cloud & DevOps à Yaoundé. Projets réels, certifications AWS, lien direct avec l\'emploi.' },
}

export default async function HomePage() {
  const data = await readData()
  return (
    <HomeClient
      stats={data.stats}
      programs={data.programs}
      testimonials={data.testimonials}
      articles={data.articles}
    />
  )
}
