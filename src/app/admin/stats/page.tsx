'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Stat } from '@/lib/types'

type StatForm = { id: string; n: string; suffix: string; labelFr: string; labelEn: string }
const toForm = (s: Stat): StatForm => ({ id: s.id, n: s.n, suffix: s.suffix, labelFr: s.label.fr, labelEn: s.label.en })
const empty = (): StatForm => ({ id: '', n: '', suffix: '', labelFr: '', labelEn: '' })

export default function StatsAdmin() {
  const [stats, setStats] = useState<Stat[]>([])
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState<StatForm>(empty())
  const [editIdx, setEditIdx] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    const res = await fetch('/api/data/stats')
    if (res.ok) setStats(await res.json())
  }, [])
  useEffect(() => { load() }, [load])

  function openEdit(s: Stat, i: number) { setForm(toForm(s)); setEditIdx(i); setModal(true) }

  async function save() {
    setSaving(true)
    const stat: Stat = { id: form.id, n: form.n, suffix: form.suffix, label: { fr: form.labelFr, en: form.labelEn } }
    const updated = editIdx === null ? [...stats, stat] : stats.map((s, i) => i === editIdx ? stat : s)
    await fetch('/api/data/stats', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) })
    setStats(updated); setSaving(false); setModal(false)
  }

  async function remove(i: number) {
    if (!confirm('Supprimer ?')) return
    const updated = stats.filter((_, idx) => idx !== i)
    await fetch('/api/data/stats', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) })
    setStats(updated)
  }

  const f = (k: keyof StatForm) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }))

  return (
    <div>
      <div className="admin-page-header">
        <h1>Statistiques ({stats.length})</h1>
        <button className="admin-btn admin-btn--green" onClick={() => { setForm(empty()); setEditIdx(null); setModal(true) }}>+ Ajouter</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, marginBottom: 24 }}>
        {stats.map((s, i) => (
          <div key={s.id} className="admin-tile" style={{ position: 'relative' }}>
            <div style={{ fontSize: 36, fontWeight: 300 }}>{s.n}<span style={{ fontSize: 22, color: '#198038' }}>{s.suffix}</span></div>
            <div style={{ fontSize: 13, color: '#6f6f6f', marginTop: 4 }}>{s.label.fr}</div>
            <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
              <button className="admin-btn admin-btn--ghost" style={{ padding: '3px 10px', fontSize: 12 }} onClick={() => openEdit(s, i)}>Modifier</button>
              <button className="admin-btn admin-btn--danger" style={{ padding: '3px 10px', fontSize: 12 }} onClick={() => remove(i)}>Suppr.</button>
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <div className="admin-modal-overlay" onClick={() => setModal(false)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal__header">
              <h2 className="admin-modal__title">{editIdx === null ? 'Nouvelle statistique' : 'Modifier'}</h2>
              <button className="admin-modal__close" onClick={() => setModal(false)}>
                <span className="ico" style={{ ['--m' as string]: "url('/icons/close.svg')", width: 20, height: 20 }} />
              </button>
            </div>
            <div className="admin-form-row">
              <div className="admin-field"><label>ID (slug interne)</label><input value={form.id} onChange={f('id')} placeholder="ex: students" /></div>
              <div className="admin-field"><label>Valeur</label><input value={form.n} onChange={f('n')} placeholder="ex: 200" /></div>
            </div>
            <div className="admin-field"><label>Suffixe</label><input value={form.suffix} onChange={f('suffix')} placeholder="ex: + ou %" /></div>
            <div className="admin-form-row">
              <div className="admin-field"><label>Libellé (FR)</label><input value={form.labelFr} onChange={f('labelFr')} /></div>
              <div className="admin-field"><label>Libellé (EN)</label><input value={form.labelEn} onChange={f('labelEn')} /></div>
            </div>
            <div className="admin-form-actions">
              <button className="admin-btn admin-btn--ghost" onClick={() => setModal(false)}>Annuler</button>
              <button className="admin-btn admin-btn--primary" onClick={save} disabled={saving}>{saving ? '…' : 'Enregistrer'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
