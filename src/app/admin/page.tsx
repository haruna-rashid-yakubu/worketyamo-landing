import { readData } from '@/lib/data'
import Link from 'next/link'

function Icon({ name }: { name: string }) {
  return (
    <span
      className="ico admin-tile__icon"
      style={{ ['--m' as string]: `url('/icons/${name}.svg')` }}
    />
  )
}

export default async function AdminDashboard() {
  const data = await readData()

  const tiles = [
    { label: 'Candidatures', count: data.applications?.length ?? 0, icon: 'document', href: '/admin/candidatures', accent: (data.applications?.filter(a => a.status === 'new').length ?? 0) > 0 ? `${data.applications?.filter(a => a.status === 'new').length} nouvelles` : undefined },
    { label: 'Programmes', count: data.programs.length, icon: 'application--web', href: '/admin/programmes' },
    { label: 'Articles', count: data.articles.length, icon: 'chart--line', href: '/admin/articles' },
    { label: 'Membres équipe', count: data.team.length, icon: 'user--avatar', href: '/admin/equipe' },
    { label: 'Témoignages', count: data.testimonials.length, icon: 'idea', href: '/admin/temoignages' },
    { label: 'FAQ', count: data.faq.length, icon: 'help', href: '/admin/faq' },
    { label: 'Stats', count: data.stats.length, icon: 'growth', href: '/admin/stats' },
  ]

  const newApps = data.applications?.filter(a => a.status === 'new') ?? []

  return (
    <div>
      <div className="admin-page-header">
        <h1>Tableau de bord</h1>
      </div>

      <div className="admin-tiles">
        {tiles.map(tile => (
          <Link key={tile.href} href={tile.href} style={{ textDecoration: 'none' }}>
            <div className="admin-tile" style={{ cursor: 'pointer' }}>
              <Icon name={tile.icon} />
              <div className="admin-tile__n">{tile.count}</div>
              <div className="admin-tile__l">{tile.label}</div>
              {tile.accent && (
                <div style={{ fontSize: 12, color: '#198038', marginTop: 6, fontWeight: 600 }}>
                  {tile.accent}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>

      {newApps.length > 0 && (
        <div style={{ background: '#fff', border: '1px solid #e0e0e0', padding: 24, marginTop: 8 }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: '#161616' }}>
            Nouvelles candidatures ({newApps.length})
          </h2>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Parcours</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {newApps.slice(0, 5).map(app => (
                  <tr key={app.id}>
                    <td>{app.name}</td>
                    <td>{app.program}</td>
                    <td>{app.date}</td>
                    <td>
                      <Link href="/admin/candidatures" style={{ color: '#0f62fe', fontSize: 13 }}>
                        Voir →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
