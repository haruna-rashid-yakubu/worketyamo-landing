import type { Metadata } from 'next'
import { getProgram, getPrograms } from '@/lib/data'
import { notFound } from 'next/navigation'
import ProgramDetailClient from './ProgramDetailClient'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const program = await getProgram(slug)
  if (!program) return {}
  return {
    title: program.title.fr,
    description: program.overview.fr,
    alternates: { canonical: `https://worketyamo.com/programmes/${slug}` },
    openGraph: {
      url: `https://worketyamo.com/programmes/${slug}`,
      title: `${program.title.fr} | Worketyamo`,
      description: program.overview.fr,
      type: 'website',
    },
  }
}

export async function generateStaticParams() {
  const programs = await getPrograms()
  return programs.map(p => ({ slug: p.slug }))
}

export default async function ProgramDetailPage({ params }: Props) {
  const { slug } = await params
  const program = await getProgram(slug)
  if (!program) notFound()
  return <ProgramDetailClient program={program} />
}
