import type { Metadata } from 'next'
import { readData } from '@/lib/data'
import AProposClient from './AProposClient'

export const metadata: Metadata = {
  title: 'À propos',
  description: 'Worketyamo est l\'académie IT d\'IT Engineering Factory. Depuis 2020, nous formons des développeurs et ingénieurs cloud à Yaoundé. Initiative éducative à but non lucratif.',
  alternates: { canonical: 'https://worketyamo.com/a-propos' },
  openGraph: { url: 'https://worketyamo.com/a-propos', title: 'À propos | Worketyamo', description: 'Notre histoire, notre mission, nos valeurs. Former l\'Afrique au numérique depuis 2020.' },
}

export default async function AProposPage() {
  const data = await readData()
  return <AProposClient stats={data.stats} />
}
