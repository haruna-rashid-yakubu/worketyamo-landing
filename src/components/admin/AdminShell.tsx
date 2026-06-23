'use client'

import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import type { ReactNode } from 'react'
import WktLogo from '@/components/WktLogo'

const navLinks = [
  { href: '/admin', label: 'Tableau de bord', icon: 'analytics', exact: true },
  { href: '/admin/candidatures', label: 'Candidatures', icon: 'document' },
  { href: '/admin/programmes', label: 'Programmes', icon: 'application--web' },
  { href: '/admin/articles', label: 'Articles', icon: 'chart--line' },
  { href: '/admin/equipe', label: 'Équipe', icon: 'user--avatar' },
  { href: '/admin/temoignages', label: 'Témoignages', icon: 'idea' },
  { href: '/admin/faq', label: 'FAQ', icon: 'help' },
  { href: '/admin/stats', label: 'Statistiques', icon: 'growth' },
]

function Icon({ name }: { name: string }) {
  return (
    <span
      className="ico"
      style={{ ['--m' as string]: `url('/icons/${name}.svg')`, width: 16, height: 16 }}
    />
  )
}

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/connexion')
  }

  function isActive(link: typeof navLinks[0]) {
    if (link.exact) return pathname === link.href
    return pathname.startsWith(link.href)
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">
          <WktLogo anim={false} />
          <div className="admin-sidebar__badge">Admin CMS</div>
        </div>

        <nav className="admin-nav">
          <div className="admin-nav__section">Navigation</div>
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`admin-nav__link${isActive(link) ? ' is-active' : ''}`}
            >
              <Icon name={link.icon} />
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="admin-sidebar__footer">
          <button className="admin-nav__link" style={{ width: '100%' }} onClick={handleLogout}>
            <Icon name="launch" />
            Se déconnecter
          </button>
          <Link href="/" className="admin-nav__link" style={{ marginTop: 4 }}>
            <Icon name="arrow--right" />
            Voir le site
          </Link>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <span className="admin-header__title">
            {navLinks.find(l => isActive(l))?.label ?? 'Admin'}
          </span>
          <span style={{ fontSize: 13, color: '#6f6f6f' }}>worketyamo.cm</span>
        </header>
        <div className="admin-content">{children}</div>
      </main>
    </div>
  )
}
