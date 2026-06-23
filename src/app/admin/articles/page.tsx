'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Article } from '@/lib/types'

type ArticleForm = {
  slug: string
  titleFr: string
  titleEn: string
  excerptFr: string
  excerptEn: string
  categoryFr: string
  categoryEn: string
  date: string
  readTime: number
  authorFr: string
}

function emptyForm(): ArticleForm {
  return {
    slug: '', titleFr: '', titleEn: '', excerptFr: '', excerptEn: '',
    categoryFr: '', categoryEn: '', date: new Date().toISOString().slice(0, 10),
    readTime: 3, authorFr: "L'équipe Worketyamo",
  }
}

function articleToForm(a: Article): ArticleForm {
  return {
    slug: a.slug,
    titleFr: a.title.fr, titleEn: a.title.en,
    excerptFr: a.excerpt.fr, excerptEn: a.excerpt.en,
    categoryFr: a.category.fr, categoryEn: a.category.en,
    date: a.date, readTime: a.readTime,
    authorFr: a.author.fr,
  }
}

export default function ArticlesAdmin() {
  const [articles, setArticles] = useState<Article[]>([])
  const [modal, setModal] = useState<'add' | 'edit' | null>(null)
  const [form, setForm] = useState<ArticleForm>(emptyForm())
  const [editSlug, setEditSlug] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    const res = await fetch('/api/data/articles')
    if (res.ok) setArticles(await res.json())
  }, [])

  useEffect(() => { load() }, [load])

  function openAdd() { setForm(emptyForm()); setEditSlug(null); setModal('add') }
  function openEdit(a: Article) { setForm(articleToForm(a)); setEditSlug(a.slug); setModal('edit') }
  function close() { setModal(null); setEditSlug(null) }

  function slugify(s: string) {
    return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  }

  async function save() {
    setSaving(true)
    const article: Article = {
      slug: form.slug || slugify(form.titleFr),
      title: { fr: form.titleFr, en: form.titleEn },
      excerpt: { fr: form.excerptFr, en: form.excerptEn },
      category: { fr: form.categoryFr, en: form.categoryEn },
      date: form.date,
      readTime: form.readTime,
      author: { fr: form.authorFr, en: form.authorFr },
      body: modal === 'edit' ? (articles.find(a => a.slug === editSlug)?.body ?? []) : [],
    }
    const updated = modal === 'add'
      ? [article, ...articles]
      : articles.map(a => a.slug === editSlug ? article : a)
    await fetch('/api/data/articles', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    })
    setArticles(updated)
    setSaving(false)
    close()
  }

  async function remove(slug: string) {
    if (!confirm('Supprimer cet article ?')) return
    const updated = articles.filter(a => a.slug !== slug)
    await fetch('/api/data/articles', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    })
    setArticles(updated)
  }

  const f = (key: keyof ArticleForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const val = key === 'readTime' ? Number(e.target.value) : e.target.value
    setForm(prev => ({ ...prev, [key]: val }))
  }

  return (
    <div>
      <div className="admin-page-header">
        <h1>Articles ({articles.length})</h1>
        <button className="admin-btn admin-btn--green" onClick={openAdd}>+ Ajouter</button>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Catégorie</th>
              <th>Date</th>
              <th>Lecture</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {articles.map(a => (
              <tr key={a.slug}>
                <td style={{ fontWeight: 600 }}>{a.title.fr}</td>
                <td>{a.category.fr}</td>
                <td>{a.date}</td>
                <td>{a.readTime} min</td>
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="admin-btn admin-btn--ghost" style={{ padding: '4px 12px', fontSize: 13 }} onClick={() => openEdit(a)}>Modifier</button>
                    <button className="admin-btn admin-btn--danger" style={{ padding: '4px 12px', fontSize: 13 }} onClick={() => remove(a.slug)}>Supprimer</button>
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
              <h2 className="admin-modal__title">{modal === 'add' ? 'Nouvel article' : 'Modifier l\'article'}</h2>
              <button className="admin-modal__close" onClick={close}>
                <span className="ico" style={{ ['--m' as string]: "url('/icons/close.svg')", width: 20, height: 20 }} />
              </button>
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

            <div className="admin-field">
              <label>Extrait (FR)</label>
              <textarea value={form.excerptFr} onChange={f('excerptFr')} />
            </div>
            <div className="admin-field">
              <label>Extrait (EN)</label>
              <textarea value={form.excerptEn} onChange={f('excerptEn')} />
            </div>

            <div className="admin-form-row">
              <div className="admin-field">
                <label>Catégorie (FR)</label>
                <input value={form.categoryFr} onChange={f('categoryFr')} placeholder="ex: Académie" />
              </div>
              <div className="admin-field">
                <label>Catégorie (EN)</label>
                <input value={form.categoryEn} onChange={f('categoryEn')} />
              </div>
            </div>

            <div className="admin-form-row">
              <div className="admin-field">
                <label>Date</label>
                <input type="date" value={form.date} onChange={f('date')} />
              </div>
              <div className="admin-field">
                <label>Temps de lecture (min)</label>
                <input type="number" value={form.readTime} onChange={f('readTime')} min={1} max={30} />
              </div>
            </div>

            <div className="admin-field">
              <label>Auteur</label>
              <input value={form.authorFr} onChange={f('authorFr')} />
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
