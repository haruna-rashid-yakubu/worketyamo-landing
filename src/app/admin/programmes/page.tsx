'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Program } from '@/lib/types'

type ProgramForm = {
  slug: string
  titleFr: string
  titleEn: string
  taglineFr: string
  taglineEn: string
  tagFr: string
  tagEn: string
  levelFr: string
  levelEn: string
  durationFr: string
  durationEn: string
  overviewFr: string
  overviewEn: string
  icon: string
  featured: boolean
}

function emptyForm(): ProgramForm {
  return {
    slug: '', titleFr: '', titleEn: '', taglineFr: '', taglineEn: '',
    tagFr: '', tagEn: '', levelFr: '', levelEn: '', durationFr: '', durationEn: '',
    overviewFr: '', overviewEn: '', icon: 'code', featured: false,
  }
}

function programToForm(p: Program): ProgramForm {
  return {
    slug: p.slug,
    titleFr: p.title.fr, titleEn: p.title.en,
    taglineFr: p.tagline.fr, taglineEn: p.tagline.en,
    tagFr: p.tag.fr, tagEn: p.tag.en,
    levelFr: p.level.fr, levelEn: p.level.en,
    durationFr: p.duration.fr, durationEn: p.duration.en,
    overviewFr: p.overview.fr, overviewEn: p.overview.en,
    icon: p.icon, featured: p.featured,
  }
}

function formToProgram(f: ProgramForm, original?: Program): Program {
  const base: Program = original ?? {
    slug: f.slug, icon: f.icon, featured: f.featured,
    tag: { fr: f.tagFr, en: f.tagEn },
    title: { fr: f.titleFr, en: f.titleEn },
    tagline: { fr: f.taglineFr, en: f.taglineEn },
    level: { fr: f.levelFr, en: f.levelEn },
    duration: { fr: f.durationFr, en: f.durationEn },
    format: { fr: '', en: '' },
    overview: { fr: f.overviewFr, en: f.overviewEn },
    objectives: [],
    audience: { fr: '', en: '' },
    prerequisites: [],
    modules: [],
    certification: { fr: '', en: '' },
    careers: [],
  }
  return {
    ...base,
    slug: f.slug || base.slug,
    icon: f.icon,
    featured: f.featured,
    tag: { fr: f.tagFr, en: f.tagEn },
    title: { fr: f.titleFr, en: f.titleEn },
    tagline: { fr: f.taglineFr, en: f.taglineEn },
    level: { fr: f.levelFr, en: f.levelEn },
    duration: { fr: f.durationFr, en: f.durationEn },
    overview: { fr: f.overviewFr, en: f.overviewEn },
  }
}

export default function ProgrammesAdmin() {
  const [programs, setPrograms] = useState<Program[]>([])
  const [modal, setModal] = useState<'add' | 'edit' | null>(null)
  const [form, setForm] = useState<ProgramForm>(emptyForm())
  const [editTarget, setEditTarget] = useState<Program | null>(null)
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    const res = await fetch('/api/data/programs')
    if (res.ok) setPrograms(await res.json())
  }, [])

  useEffect(() => { load() }, [load])

  function openAdd() { setForm(emptyForm()); setEditTarget(null); setModal('add') }
  function openEdit(p: Program) { setForm(programToForm(p)); setEditTarget(p); setModal('edit') }
  function close() { setModal(null); setEditTarget(null) }

  function slugify(s: string) {
    return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  }

  async function save() {
    setSaving(true)
    const updated = modal === 'add'
      ? [...programs, formToProgram(form)]
      : programs.map(p => p.slug === editTarget?.slug ? formToProgram(form, p) : p)
    await fetch('/api/data/programs', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    })
    setPrograms(updated)
    setSaving(false)
    close()
  }

  async function remove(slug: string) {
    if (!confirm('Supprimer ce programme ?')) return
    const updated = programs.filter(p => p.slug !== slug)
    await fetch('/api/data/programs', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    })
    setPrograms(updated)
  }

  const f = (key: keyof ProgramForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const val = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value
    setForm(prev => ({ ...prev, [key]: val }))
  }

  return (
    <div>
      <div className="admin-page-header">
        <h1>Programmes ({programs.length})</h1>
        <button className="admin-btn admin-btn--green" onClick={openAdd}>+ Ajouter</button>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Tag</th>
              <th>Niveau</th>
              <th>Durée</th>
              <th>Mis en avant</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {programs.map(p => (
              <tr key={p.slug}>
                <td style={{ fontWeight: 600 }}>{p.title.fr}</td>
                <td>{p.tag.fr}</td>
                <td>{p.level.fr}</td>
                <td>{p.duration.fr}</td>
                <td>{p.featured ? '✓' : '—'}</td>
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="admin-btn admin-btn--ghost" style={{ padding: '4px 12px', fontSize: 13 }} onClick={() => openEdit(p)}>Modifier</button>
                    <button className="admin-btn admin-btn--danger" style={{ padding: '4px 12px', fontSize: 13 }} onClick={() => remove(p.slug)}>Supprimer</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="admin-modal-overlay" onClick={close}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal__header">
              <h2 className="admin-modal__title">{modal === 'add' ? 'Ajouter un programme' : 'Modifier le programme'}</h2>
              <button className="admin-modal__close" onClick={close}>
                <span className="ico" style={{ ['--m' as string]: "url('/icons/close.svg')", width: 20, height: 20 }} />
              </button>
            </div>

            <div className="admin-field">
              <label>Slug (URL)</label>
              <input value={form.slug} onChange={f('slug')} placeholder="ex: cloud-devops" onBlur={e => setForm(prev => ({ ...prev, slug: slugify(e.target.value) }))} />
            </div>

            <div className="admin-form-row">
              <div className="admin-field">
                <label>Titre (FR)</label>
                <input value={form.titleFr} onChange={f('titleFr')} />
              </div>
              <div className="admin-field">
                <label>Titre (EN)</label>
                <input value={form.titleEn} onChange={f('titleEn')} />
              </div>
            </div>

            <div className="admin-form-row">
              <div className="admin-field">
                <label>Accroche (FR)</label>
                <input value={form.taglineFr} onChange={f('taglineFr')} />
              </div>
              <div className="admin-field">
                <label>Accroche (EN)</label>
                <input value={form.taglineEn} onChange={f('taglineEn')} />
              </div>
            </div>

            <div className="admin-form-row">
              <div className="admin-field">
                <label>Tag (FR)</label>
                <input value={form.tagFr} onChange={f('tagFr')} placeholder="ex: Infrastructure" />
              </div>
              <div className="admin-field">
                <label>Tag (EN)</label>
                <input value={form.tagEn} onChange={f('tagEn')} />
              </div>
            </div>

            <div className="admin-form-row">
              <div className="admin-field">
                <label>Niveau (FR)</label>
                <input value={form.levelFr} onChange={f('levelFr')} placeholder="ex: Débutant +" />
              </div>
              <div className="admin-field">
                <label>Durée (FR)</label>
                <input value={form.durationFr} onChange={f('durationFr')} placeholder="ex: 6–9 mois" />
              </div>
            </div>

            <div className="admin-field">
              <label>Vue d&apos;ensemble (FR)</label>
              <textarea value={form.overviewFr} onChange={f('overviewFr')} />
            </div>
            <div className="admin-field">
              <label>Vue d&apos;ensemble (EN)</label>
              <textarea value={form.overviewEn} onChange={f('overviewEn')} />
            </div>

            <div className="admin-form-row">
              <div className="admin-field">
                <label>Icône</label>
                <input value={form.icon} onChange={f('icon')} placeholder="ex: cloud" />
              </div>
              <div className="admin-field" style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 28 }}>
                <input type="checkbox" id="featured" checked={form.featured} onChange={f('featured')} style={{ width: 16, height: 16 }} />
                <label htmlFor="featured" style={{ marginBottom: 0, cursor: 'pointer' }}>Mis en avant</label>
              </div>
            </div>

            <div className="admin-form-actions">
              <button className="admin-btn admin-btn--ghost" onClick={close}>Annuler</button>
              <button className="admin-btn admin-btn--primary" onClick={save} disabled={saving}>
                {saving ? 'Enregistrement…' : 'Enregistrer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
