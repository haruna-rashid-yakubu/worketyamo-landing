'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Application } from '@/lib/types'

const STATUS_LABELS: Record<string, string> = {
  new: 'Nouvelle',
  interview: 'Entretien',
  accepted: 'Acceptée',
  rejected: 'Refusée',
}

const STATUS_CLASS: Record<string, string> = {
  new: 'status-new',
  interview: 'status-interview',
  accepted: 'status-accepted',
  rejected: 'status-rejected',
}

function StatusSelect({ id, status, onChange }: { id: string; status: string; onChange: (id: string, s: string) => void }) {
  return (
    <select
      value={status}
      onChange={e => onChange(id, e.target.value)}
      style={{ fontSize: 12, padding: '3px 6px', border: '1px solid #e0e0e0', background: '#f4f4f4', fontFamily: 'inherit' }}
    >
      {Object.entries(STATUS_LABELS).map(([v, l]) => (
        <option key={v} value={v}>{l}</option>
      ))}
    </select>
  )
}

export default function CandidaturesPage() {
  const [apps, setApps] = useState<Application[]>([])
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState<Application | null>(null)

  const load = useCallback(async () => {
    const res = await fetch('/api/candidatures')
    if (res.ok) setApps(await res.json())
  }, [])

  useEffect(() => { load() }, [load])

  async function updateStatus(id: string, status: string) {
    await fetch('/api/candidatures', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    })
    setApps(prev => prev.map(a => a.id === id ? { ...a, status: status as Application['status'] } : a))
  }

  const filtered = filter === 'all' ? apps : apps.filter(a => a.status === filter)

  return (
    <div>
      <div className="admin-page-header">
        <h1>Candidatures ({apps.length})</h1>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {['all', 'new', 'interview', 'accepted', 'rejected'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="admin-btn"
            style={{
              background: filter === f ? '#161616' : '#fff',
              color: filter === f ? '#fff' : '#525252',
              border: '1px solid #e0e0e0',
              padding: '6px 14px',
              fontSize: 13,
            }}
          >
            {f === 'all' ? `Toutes (${apps.length})` : `${STATUS_LABELS[f]} (${apps.filter(a => a.status === f).length})`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="admin-empty">Aucune candidature dans cette catégorie.</div>
      ) : (
        <div className="admin-table-wrap">
          <div className="admin-toolbar">
            <span className="admin-count">{filtered.length} candidature{filtered.length > 1 ? 's' : ''}</span>
          </div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Email</th>
                <th>Parcours</th>
                <th>Format</th>
                <th>Date</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(app => (
                <tr key={app.id}>
                  <td style={{ fontWeight: 600 }}>{app.name}</td>
                  <td>
                    <a href={`mailto:${app.email}`} style={{ color: '#0f62fe' }}>{app.email}</a>
                  </td>
                  <td>{app.program}</td>
                  <td>{app.format}</td>
                  <td>{app.date}</td>
                  <td>
                    <span className={`status-badge ${STATUS_CLASS[app.status]}`}>
                      {STATUS_LABELS[app.status]}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <StatusSelect id={app.id} status={app.status} onChange={updateStatus} />
                      <button
                        onClick={() => setSelected(app)}
                        style={{ fontSize: 12, color: '#0f62fe', background: 'none', border: 'none', cursor: 'pointer' }}
                      >
                        Voir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div className="admin-modal-overlay" onClick={() => setSelected(null)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal__header">
              <h2 className="admin-modal__title">{selected.name}</h2>
              <button className="admin-modal__close" onClick={() => setSelected(null)}>
                <span className="ico" style={{ ['--m' as string]: "url('/icons/close.svg')", width: 20, height: 20 }} />
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div><span style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', letterSpacing: 1 }}>Email</span><br /><a href={`mailto:${selected.email}`} style={{ color: '#0f62fe' }}>{selected.email}</a></div>
              <div><span style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', letterSpacing: 1 }}>Téléphone</span><br />{selected.phone}</div>
              <div><span style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', letterSpacing: 1 }}>Parcours</span><br />{selected.program}</div>
              <div><span style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', letterSpacing: 1 }}>Format</span><br />{selected.format}</div>
              <div><span style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', letterSpacing: 1 }}>Ville</span><br />{selected.city || '—'}</div>
              <div><span style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', letterSpacing: 1 }}>Date</span><br />{selected.date}</div>
            </div>
            {selected.portfolio && (
              <div style={{ marginBottom: 16 }}>
                <span style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', letterSpacing: 1 }}>Portfolio</span>
                <br />
                <a href={selected.portfolio} target="_blank" rel="noopener noreferrer" style={{ color: '#0f62fe' }}>{selected.portfolio}</a>
              </div>
            )}
            <div style={{ marginBottom: 20 }}>
              <span style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', letterSpacing: 1 }}>Motivation</span>
              <p style={{ marginTop: 8, fontSize: 14, lineHeight: 1.6, color: '#161616', background: '#f4f4f4', padding: 16 }}>
                {selected.motivation}
              </p>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span style={{ fontSize: 13, color: '#525252' }}>Changer le statut :</span>
              <StatusSelect
                id={selected.id}
                status={selected.status}
                onChange={(id, s) => {
                  updateStatus(id, s)
                  setSelected({ ...selected, status: s as Application['status'] })
                }}
              />
              <button className="admin-btn admin-btn--ghost" onClick={() => setSelected(null)}>
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
