'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLang } from '@/contexts/LangContext'

const NAV_ITEMS = [
  { href: '/',            icon: 'dashboard.svg', fr: 'Accueil',    en: 'Home',      exact: true,  cta: false },
  { href: '/programmes',  icon: 'idea.svg',      fr: 'Formations', en: 'Programs',  exact: false, cta: false },
  { href: '/parcours',    icon: 'growth.svg',    fr: 'Parcours',   en: 'Tracks',    exact: false, cta: false },
  { href: '/actualites',  icon: 'view.svg',      fr: 'Actus',      en: 'News',      exact: false, cta: false },
  { href: '/candidature', icon: 'send.svg',      fr: 'Postuler',   en: 'Apply',     exact: false, cta: true  },
]

export default function BottomNav() {
  const pathname = usePathname()
  const { lang } = useLang()

  return (
    <nav className="bottom-nav" aria-label={lang === 'fr' ? 'Navigation rapide' : 'Quick navigation'}>
      {NAV_ITEMS.map(item => {
        const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`bottom-nav__item${isActive ? ' is-active' : ''}${item.cta ? ' bottom-nav__item--cta' : ''}`}
            aria-current={isActive ? 'page' : undefined}
          >
            <span
              className="ico bottom-nav__ico"
              style={{ ['--m' as string]: `url('/icons/${item.icon}')` }}
            />
            <span className="bottom-nav__label">
              {lang === 'fr' ? item.fr : item.en}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
