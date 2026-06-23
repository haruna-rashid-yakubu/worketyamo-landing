'use client'

import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { useLang } from '@/contexts/LangContext'
import { t } from '@/lib/i18n'
import type { Article } from '@/lib/types'

interface Props {
  article: Article
}

export default function ArticleClient({ article }: Props) {
  const { lang } = useLang()

  return (
    <>
      <Nav />

      <header className="phead">
        <div className="phead__bg" />
        <div className="phead__in">
          <div className="crumbs">
            <Link href="/">{lang === 'fr' ? 'Accueil' : 'Home'}</Link>
            <span className="ico" style={{ ['--m' as string]: `url('/icons/chevron--right.svg')` }} />
            <Link href="/actualites">{lang === 'fr' ? 'Actualités' : 'News'}</Link>
            <span className="ico" style={{ ['--m' as string]: `url('/icons/chevron--right.svg')` }} />
            <span>{t(article.title, lang)}</span>
          </div>
          <div className="phead__eyebrow">{t(article.category, lang)}</div>
          <h1><b>{t(article.title, lang)}</b></h1>
          <p className="phead__sub">{t(article.excerpt, lang)}</p>
          <div style={{ marginTop: '20px', display: 'flex', gap: '16px', rowGap: '6px', flexWrap: 'wrap', fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>
            <span>
              {new Date(article.date).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
                day: 'numeric', month: 'long', year: 'numeric'
              })}
            </span>
            <span>·</span>
            <span>{article.readTime} min {lang === 'fr' ? 'de lecture' : 'read'}</span>
            <span>·</span>
            <span>{t(article.author, lang)}</span>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            {article.body.map((block, i) => {
              const text = lang === 'fr' ? block.fr : block.en
              if (block.type === 'h') {
                return (
                  <h2 key={i} style={{ fontSize: '22px', fontWeight: 600, color: 'var(--c-blue-900)', margin: '40px 0 16px' }}>
                    {text}
                  </h2>
                )
              }
              if (block.type === 'quote') {
                return (
                  <blockquote key={i} style={{
                    borderLeft: '4px solid var(--c-green)',
                    margin: '32px 0',
                    padding: '20px 24px',
                    background: 'var(--c-layer)',
                    fontStyle: 'italic',
                    fontSize: '18px',
                    color: 'var(--c-text-2)',
                    lineHeight: 1.6,
                  }}>
                    &ldquo;{text}&rdquo;
                  </blockquote>
                )
              }
              return (
                <p key={i} style={{ fontSize: '17px', color: 'var(--c-text-2)', lineHeight: 1.75, margin: '20px 0' }}>
                  {text}
                </p>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section--layer" style={{ padding: '48px 0' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <Link href="/actualites" className="btn btn--ghost" style={{ margin: '0 auto' }}>
            <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')`, transform: 'rotate(180deg)' }} />
            {lang === 'fr' ? 'Retour aux actualités' : 'Back to news'}
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
