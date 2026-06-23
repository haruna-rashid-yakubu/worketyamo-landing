'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLang } from '@/contexts/LangContext'
import WktLogo from '@/components/WktLogo'
import BottomNav from '@/components/BottomNav'

const IEF_URL = process.env.NEXT_PUBLIC_IEF_URL ?? 'http://localhost:3001'

export default function Nav() {
  const { lang, setLang } = useLang()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const links = [
    { href: '/programmes', fr: 'Programmes', en: 'Programs' },
    { href: '/parcours', fr: 'Parcours', en: 'Tracks' },
    { href: '/actualites', fr: 'Actualités', en: 'News' },
    { href: '/a-propos', fr: 'À propos', en: 'About' },
    { href: '/faq', fr: 'FAQ', en: 'FAQ' },
  ]

  return (
    <>
      <nav className="nav" style={scrolled ? { boxShadow: '0 2px 16px rgba(0,0,0,0.08)' } : {}}>
        <div className="nav__in">
          <Link href="/" className="nav__logo">
            <WktLogo />
          </Link>

          <div className={`nav__links${isOpen ? ' is-open' : ''}`}>
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className={pathname.startsWith(l.href) ? 'is-current' : ''}
                onClick={() => setIsOpen(false)}
              >
                {lang === 'fr' ? l.fr : l.en}
              </Link>
            ))}

            {/* Mobile-only panel footer: CTA + cross-link */}
            <div className="nav__panel-foot">
              <Link
                href="/candidature"
                className="btn btn--orange"
                onClick={() => setIsOpen(false)}
              >
                {lang === 'fr' ? "Rejoindre l'académie" : 'Join the academy'}
                <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')` }} />
              </Link>
              <a
                href={IEF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="nav__cross"
              >
                <span className="ico" style={{ ['--m' as string]: `url('/icons/launch.svg')` }} />
                IT Engineering Factory
              </a>
            </div>
          </div>

          <div className="nav__actions">
            <a
              href={IEF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nav__cross"
            >
              <span className="ico" style={{ ['--m' as string]: `url('/icons/launch.svg')` }} />
              {lang === 'fr' ? 'IT Engineering Factory' : 'IT Engineering Factory'}
            </a>

            <div className="lang">
              <button
                className={lang === 'fr' ? 'is-active' : ''}
                onClick={() => setLang('fr')}
                aria-label="Français"
              >
                FR
              </button>
              <button
                className={lang === 'en' ? 'is-active' : ''}
                onClick={() => setLang('en')}
                aria-label="English"
              >
                EN
              </button>
            </div>

            <Link
              href="/candidature"
              className="btn btn--orange btn--sm"
              onClick={() => setIsOpen(false)}
            >
              {lang === 'fr' ? "Rejoindre l'académie" : 'Join the academy'}
              <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')` }} />
            </Link>

            <button
              className="btn btn--ghost btn--sm nav__burger"
              aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={isOpen}
              onClick={() => setIsOpen(!isOpen)}
            >
              <span
                className="ico"
                style={{ ['--m' as string]: isOpen ? `url('/icons/close.svg')` : `url('/icons/menu.svg')` }}
              />
            </button>
          </div>
        </div>
      </nav>
      <BottomNav />
    </>
  )
}
