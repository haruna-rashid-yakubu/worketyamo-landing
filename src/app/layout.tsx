import type { Metadata, Viewport } from 'next'
import { cookies } from 'next/headers'
import type { Lang } from '@/lib/types'
import { LangProvider } from '@/contexts/LangContext'
import RevealObserver from '@/components/RevealObserver'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://worketyamo.com'),
  title: {
    template: '%s | Worketyamo',
    default: 'Worketyamo — Académie IT à Yaoundé',
  },
  description: 'Formation IT de qualité au Cameroun. Développement Web Fullstack, Cloud & DevOps. Devenez développeur ou ingénieur cloud certifié.',
  openGraph: {
    type: 'website',
    locale: 'fr_CM',
    alternateLocale: ['en_US'],
    siteName: 'Worketyamo',
    url: 'https://worketyamo.com',
    title: 'Worketyamo — Académie IT à Yaoundé',
    description: 'Formation IT de qualité au Cameroun. Développement Web Fullstack, Cloud & DevOps. Devenez développeur ou ingénieur cloud certifié.',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Worketyamo Académie IT' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Worketyamo — Académie IT à Yaoundé',
    description: 'Formation IT de qualité au Cameroun. Développement Web Fullstack, Cloud & DevOps.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: {
    canonical: 'https://worketyamo.com',
    languages: { fr: 'https://worketyamo.com', en: 'https://worketyamo.com' },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  const langCookie = cookieStore.get('wkt_lang')
  const lang: Lang = (langCookie?.value === 'en' ? 'en' : 'fr') as Lang

  return (
    <html lang={lang}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'EducationalOrganization',
            name: 'Worketyamo',
            url: 'https://worketyamo.com',
            logo: 'https://worketyamo.com/logo.png',
            description: 'Académie IT à but non lucratif. Développement Web, Cloud & DevOps. Yaoundé, Cameroun.',
            address: { '@type': 'PostalAddress', addressLocality: 'Yaoundé', addressCountry: 'CM' },
            email: 'contact@worketyamo.com',
            parentOrganization: { '@type': 'Organization', name: 'IT Engineering Factory', url: 'https://itengineering.cm' },
          }) }}
        />
        <LangProvider initial={lang}>
          <RevealObserver />
          {children}
        </LangProvider>
      </body>
    </html>
  )
}
