'use client'

import { useState, useEffect, useCallback } from 'react'
import type { TeamMember } from '@/lib/types'

type MemberForm = { name: string; roleFr: string; roleEn: string; bioFr: string; bioEn: string }
const empty = (): MemberForm => ({ name: '', roleFr: '', roleEn: '', bioFr: '', bioEn: '' })

export default function EquipeAdmin() {
  const [team, setTeam] = useState<TeamMember[]>([])
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState<MemberForm>(empty())
  const [editIdx, setEditIdx] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    const res = await fetch('/api/data/team')
    if (res.ok) setTeam(await res.json())
  }, [])
  useEffect(() => { load() }, [load])

  function openAdd() { setForm(empty()); setEditIdx(null); setModal(true) }
  function openEdit(m: TeamMember, i: number) {
    setForm({ name: m.name, roleFr: m.role.fr, roleEn: m.role.en, bioFr: m.bio.fr, bioEn: m.bio.en })
    setEditIdx(i); setModal(true)
  }

  async function save() {
    setSaving(true)
    const member: TeamMember = { name: form.name, role: { fr: form.roleFr, en: form.roleEn }, bio: { fr: form.bioFr, en: form.bioEn } }
    const updated = editIdx === null ? [...team, member] : team.map((m, i) => i === editIdx ? member : m)
    await fetch('/api/data/team', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) })
    setTeam(updated); setSaving(false); setModal(false)
  }

  async function remove(i: number) {
    if (!confirm('Supprimer ce membre ?')) return
    const updated = team.filter((_, idx) => idx !== i)
    await fetch('/api/data/team', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) })
    setTeam(updated)
  }

  const f = (k: keyof MemberForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }))

  return (
    <div>
      <div className="admin-page-header">
        <h1>Équipe ({team.length})</h1>
        <button className="admin-btn admin-btn--green" onClick={openAdd}>+ Ajouter</button>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Nom</th><th>Rôle</th><th>Actions</th></tr></thead>
          <tbody>
            {team.map((m, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 600 }}>{m.name}</td>
                <td>{m.role.fr}</td>
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="admin-btn admin-btn--ghost" style={{ padding: '4px 12px', fontSize: 13 }} onClick={() => openEdit(m, i)}>Modifier</button>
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
              <h2 className="admin-modal__title">{editIdx === null ? 'Nouveau membre' : 'Modifier'}</h2>
              <button className="admin-modal__close" onClick={() => setModal(false)}>
                <span className="ico" style={{ ['--m' as string]: "url('/icons/close.svg')", width: 20, height: 20 }} />
              </button>
            </div>
            <div className="admin-field"><label>Nom complet</label><input value={form.name} onChange={f('name')} /></div>
            <div className="admin-form-row">
              <div className="admin-field"><label>Rôle (FR)</label><input value={form.roleFr} onChange={f('roleFr')} /></div>
              <div className="admin-field"><label>Rôle (EN)</label><input value={form.roleEn} onChange={f('roleEn')} /></div>
            </div>
            <div className="admin-field"><label>Bio (FR)</label><textarea value={form.bioFr} onChange={f('bioFr')} /></div>
            <div className="admin-field"><label>Bio (EN)</label><textarea value={form.bioEn} onChange={f('bioEn')} /></div>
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
