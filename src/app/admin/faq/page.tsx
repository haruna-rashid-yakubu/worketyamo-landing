'use client'

import { useState, useEffect, useCallback } from 'react'
import type { FaqItem } from '@/lib/types'

type FaqForm = { groupFr: string; groupEn: string; qFr: string; qEn: string; aFr: string; aEn: string }
const empty = (): FaqForm => ({ groupFr: '', groupEn: '', qFr: '', qEn: '', aFr: '', aEn: '' })

export default function FaqAdmin() {
  const [items, setItems] = useState<FaqItem[]>([])
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState<FaqForm>(empty())
  const [editIdx, setEditIdx] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    const res = await fetch('/api/data/faq')
    if (res.ok) setItems(await res.json())
  }, [])
  useEffect(() => { load() }, [load])

  function openEdit(item: FaqItem, i: number) {
    setForm({ groupFr: item.group.fr, groupEn: item.group.en, qFr: item.q.fr, qEn: item.q.en, aFr: item.a.fr, aEn: item.a.en })
    setEditIdx(i); setModal(true)
  }

  async function save() {
    setSaving(true)
    const faq: FaqItem = { group: { fr: form.groupFr, en: form.groupEn }, q: { fr: form.qFr, en: form.qEn }, a: { fr: form.aFr, en: form.aEn } }
    const updated = editIdx === null ? [...items, faq] : items.map((x, i) => i === editIdx ? faq : x)
    await fetch('/api/data/faq', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) })
    setItems(updated); setSaving(false); setModal(false)
  }

  async function remove(i: number) {
    if (!confirm('Supprimer ?')) return
    const updated = items.filter((_, idx) => idx !== i)
    await fetch('/api/data/faq', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) })
    setItems(updated)
  }

  const f = (k: keyof FaqForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }))

  const groups = [...new Set(items.map(i => i.group.fr))]

  return (
    <div>
      <div className="admin-page-header">
        <h1>FAQ ({items.length})</h1>
        <button className="admin-btn admin-btn--green" onClick={() => { setForm(empty()); setEditIdx(null); setModal(true) }}>+ Ajouter</button>
      </div>

      {groups.map(group => (
        <div key={group} style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 13, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', color: '#6f6f6f', marginBottom: 8 }}>{group}</h2>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Question</th><th>Actions</th></tr></thead>
              <tbody>
                {items.filter(it => it.group.fr === group).map((item, localIdx) => {
                  const globalIdx = items.indexOf(item)
                  return (
                    <tr key={globalIdx}>
                      <td>{item.q.fr}</td>
                      <td>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button className="admin-btn admin-btn--ghost" style={{ padding: '4px 12px', fontSize: 13 }} onClick={() => openEdit(item, globalIdx)}>Modifier</button>
                          <button className="admin-btn admin-btn--danger" style={{ padding: '4px 12px', fontSize: 13 }} onClick={() => remove(globalIdx)}>Supprimer</button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {modal && (
        <div className="admin-modal-overlay" onClick={() => setModal(false)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal__header">
              <h2 className="admin-modal__title">{editIdx === null ? 'Nouvelle question' : 'Modifier la question'}</h2>
              <button className="admin-modal__close" onClick={() => setModal(false)}>
                <span className="ico" style={{ ['--m' as string]: "url('/icons/close.svg')", width: 20, height: 20 }} />
              </button>
            </div>
            <div className="admin-form-row">
              <div className="admin-field"><label>Groupe (FR)</label><input value={form.groupFr} onChange={f('groupFr')} placeholder="ex: Admissions" /></div>
              <div className="admin-field"><label>Groupe (EN)</label><input value={form.groupEn} onChange={f('groupEn')} placeholder="ex: Admissions" /></div>
            </div>
            <div className="admin-field"><label>Question (FR)</label><input value={form.qFr} onChange={f('qFr')} /></div>
            <div className="admin-field"><label>Question (EN)</label><input value={form.qEn} onChange={f('qEn')} /></div>
            <div className="admin-field"><label>Réponse (FR)</label><textarea value={form.aFr} onChange={f('aFr')} style={{ minHeight: 100 }} /></div>
            <div className="admin-field"><label>Réponse (EN)</label><textarea value={form.aEn} onChange={f('aEn')} style={{ minHeight: 100 }} /></div>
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
