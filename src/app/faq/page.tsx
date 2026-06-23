import type { Metadata } from 'next'
import { readData } from '@/lib/data'
import FaqClient from './FaqClient'

export const metadata: Metadata = {
  title: 'FAQ — Questions fréquentes',
  description: 'Toutes les réponses à vos questions sur les formations Worketyamo : admission, prérequis, financement, format des cours, certifications et débouchés professionnels.',
  alternates: { canonical: 'https://worketyamo.com/faq' },
  openGraph: { url: 'https://worketyamo.com/faq', title: 'FAQ | Worketyamo', description: 'Questions fréquentes sur l\'admission, les cours et les certifications à Worketyamo.' },
}

export default async function FaqPage() {
  const data = await readData()
  return <FaqClient faq={data.faq} />
}
