import type { Metadata } from 'next'
import { getPrograms } from '@/lib/data'
import ParcoursClient from './ParcoursClient'

export const metadata: Metadata = {
  title: 'Parcours de formation',
  description: 'Choisissez votre format d\'apprentissage : formation continue, bootcamp intensif ou cours en ligne. Comparatif détaillé pour trouver le rythme qui correspond à votre profil.',
  alternates: { canonical: 'https://worketyamo.com/parcours' },
  openGraph: { url: 'https://worketyamo.com/parcours', title: 'Parcours de formation | Worketyamo', description: 'Formation continue, bootcamp, cours en ligne — comparez les formats et choisissez.' },
}

export default async function ParcoursPage() {
  const programs = await getPrograms()
  const featured = programs.filter(p => p.featured)
  return <ParcoursClient programs={programs} featured={featured} />
}
