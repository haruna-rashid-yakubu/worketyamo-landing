import type { Metadata } from 'next'
import CandidatureClient from './CandidatureClient'

export const metadata: Metadata = {
  title: 'Candidature',
  description: 'Postulez à Worketyamo. Les candidatures sont ouvertes en continu. Remplissez le formulaire et rejoignez la prochaine promotion de développeurs et ingénieurs cloud.',
  alternates: { canonical: 'https://worketyamo.com/candidature' },
  openGraph: { url: 'https://worketyamo.com/candidature', title: 'Candidature | Worketyamo', description: 'Rejoignez Worketyamo. Candidatures ouvertes en continu.' },
}

export default function CandidaturePage() {
  return <CandidatureClient />
}
