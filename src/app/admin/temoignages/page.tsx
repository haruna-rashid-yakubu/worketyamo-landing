'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Testimonial } from '@/lib/types'

type TForm = { name: string; roleFr: string; roleEn: string; quoteFr: string; quoteEn: string; trackFr: string; trackEn: string; featured: boolean }
const empty = (): TForm => ({ name: '', roleFr: '', roleEn: '', quoteFr: '', quoteEn: '', trackFr: '', trackEn: '', featured: false })

export default function TemoignagesAdmin() {
  const [items, setItems] = useState<Testimonial[]>([])
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState<TForm>(empty())
  const [editIdx, setEditIdx] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    const res = await fetch('/api/data/testimonials')
    if (res.ok) setItems(await res.json())
  }, [])
  useEffect(() => { load() }, [load])

  function openEdit(t: Testimonial, i: number) {
    setForm({ name: t.name, roleFr: t.role.fr, roleEn: t.role.en, quoteFr: t.quote.fr, quoteEn: t.quote.en, trackFr: t.track.fr, trackEn: t.track.en, featured: t.featured })
    setEditIdx(i); setModal(true)
  }

  async function save() {
    setSaving(true)
    const t: Testimonial = { name: form.name, role: { fr: form.roleFr, en: form.roleEn }, quote: { fr: form.quoteFr, en: form.quoteEn }, track: { fr: form.trackFr, en: form.trackEn }, featured: form.featured }
    const updated = editIdx === null ? [...items, t] : items.map((x, i) => i === editIdx ? t : x)
    await fetch('/api/data/testimonials', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) })
    setItems(updated); setSaving(false); setModal(false)
  }

  async function remove(i: number) {
    if (!confirm('Supprimer ?')) return
    const updated = items.filter((_, idx) => idx !== i)
    await fetch('/api/data/testimonials', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) })
    setItems(updated)
  }

  const f = (k: keyof TForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value }))

  return (
    <div>
      <div className="admin-page-header">
        <h1>Témoignages ({items.length})</h1>
        <button className="admin-btn admin-btn--green" onClick={() => { setForm(empty()); setEditIdx(null); setModal(true) }}>+ Ajouter</button>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Nom</th><th>Rôle</th><th>Parcours</th><th>Mis en avant</th><th>Actions</th></tr></thead>
          <tbody>
            {items.map((t, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 600 }}>{t.name}</td>
                <td>{t.role.fr}</td>
                <td>{t.track.fr}</td>
                <td>{t.featured ? '✓' : '—'}</td>
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="admin-btn admin-btn--ghost" style={{ padding: '4px 12px', fontSize: 13 }} onClick={() => openEdit(t, i)}>Modifier</button>
                    <button className="admin-btn admin-btn--danger" style={{ padding: '4px 12px', fontSize: 13 }} onClick={() => remove(i)}>Supprimer</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {modal && (
        <div className="admin-modal-overlay" onClick={() => setModal(false)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal__header">
              <h2 className="admin-modal__title">{editIdx === null ? 'Nouveau témoignage' : 'Modifier'}</h2>
              <button className="admin-modal__close" onClick={() => setModal(false)}>
                <span className="ico" style={{ ['--m' as string]: "url('/icons/close.svg')", width: 20, height: 20 }} />
              </button>
            </div>
            <div className="admin-field"><label>Nom</label><input value={form.name} onChange={f('name')} /></div>
            <div className="admin-form-row">
              <div className="admin-field"><label>Rôle (FR)</label><input value={form.roleFr} onChange={f('roleFr')} /></div>
              <div className="admin-field"><label>Rôle (EN)</label><input value={form.roleEn} onChange={f('roleEn')} /></div>
            </div>
            <div className="admin-form-row">
              <div className="admin-field"><label>Parcours (FR)</label><input value={form.trackFr} onChange={f('trackFr')} /></div>
              <div className="admin-field"><label>Parcours (EN)</label><input value={form.trackEn} onChange={f('trackEn')} /></div>
            </div>
            <div className="admin-field"><label>Citation (FR)</label><textarea value={form.quoteFr} onChange={f('quoteFr')} /></div>
            <div className="admin-field"><label>Citation (EN)</label><textarea value={form.quoteEn} onChange={f('quoteEn')} /></div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16 }}>
              <input type="checkbox" id="feat" checked={form.featured} onChange={f('featured')} />
              <label htmlFor="feat" style={{ cursor: 'pointer', fontSize: 14 }}>Mis en avant (page d&apos;accueil)</label>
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
