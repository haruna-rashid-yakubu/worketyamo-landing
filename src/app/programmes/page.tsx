import type { Metadata } from 'next'
import { getPrograms } from '@/lib/data'
import ProgramsClient from './ProgramsClient'

export const metadata: Metadata = {
  title: 'Nos programmes de formation',
  description: 'Découvrez le catalogue complet des formations Worketyamo : Développement Web Fullstack, Cloud & DevOps, Python, Cybersécurité. Formations continues, bootcamps et cours en ligne.',
  alternates: { canonical: 'https://worketyamo.com/programmes' },
  openGraph: { url: 'https://worketyamo.com/programmes', title: 'Programmes de formation | Worketyamo', description: 'Catalogue complet des formations IT à Yaoundé : Web, Cloud, Data, Cybersécurité.' },
}

export default async function ProgrammesPage() {
  const programs = await getPrograms()
  return <ProgramsClient programs={programs} />
}
