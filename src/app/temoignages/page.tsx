import type { Metadata } from 'next'
import { readData } from '@/lib/data'
import TemoignagesClient from './TemoignagesClient'

export const metadata: Metadata = {
  title: 'Témoignages',
  description: 'Ils ont été formés à Worketyamo. Découvrez les témoignages de nos diplômés : leur parcours, leur évolution de carrière et leur expérience au sein de l\'académie.',
  alternates: { canonical: 'https://worketyamo.com/temoignages' },
  openGraph: { url: 'https://worketyamo.com/temoignages', title: 'Témoignages | Worketyamo', description: 'Retours d\'expérience de nos diplômés en développement web et Cloud & DevOps.' },
}

export default async function TemoignagesPage() {
  const data = await readData()
  return <TemoignagesClient testimonials={data.testimonials} />
}
