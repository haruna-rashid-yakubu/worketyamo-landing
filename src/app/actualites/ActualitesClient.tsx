'use client'

import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { useLang } from '@/contexts/LangContext'
import { t } from '@/lib/i18n'
import type { Article } from '@/lib/types'

interface Props {
  articles: Article[]
}

export default function ActualitesClient({ articles }: Props) {
  const { lang } = useLang()

  return (
    <>
      <Nav />

      <header className="phead">
        <div className="phead__bg" />
        <div className="phead__in reveal">
          <div className="crumbs">
            <Link href="/">{lang === 'fr' ? 'Accueil' : 'Home'}</Link>
            <span className="ico" style={{ ['--m' as string]: `url('/icons/chevron--right.svg')` }} />
            <span>{lang === 'fr' ? 'Actualités' : 'News'}</span>
          </div>
          <div className="phead__eyebrow">{lang === 'fr' ? 'Blog & Actualités' : 'Blog & News'}</div>
          <h1>
            {lang === 'fr' ? (
              <>Les <b>dernières nouvelles</b><br />de l'académie</>
            ) : (
              <>The <b>latest news</b><br />from the academy</>
            )}
          </h1>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          {articles.length === 0 ? (
            <p className="empty-state">
              {lang === 'fr' ? 'Aucun article pour le moment.' : 'No articles yet.'}
            </p>
          ) : (
            <div className="acards reveal">
              {articles.map(article => (
                <Link
                  key={article.slug}
                  href={`/actualites/${article.slug}`}
                  className="acard"
                >
                  <span className="acard__cat">{t(article.category, lang)}</span>
                  <h3>{t(article.title, lang)}</h3>
                  <p>{t(article.excerpt, lang)}</p>
                  <div className="acard__meta">
                    <span>
                      {new Date(article.date).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
                        day: 'numeric', month: 'long', year: 'numeric'
                      })}
                    </span>
                    <span>·</span>
                    <span>{article.readTime} min</span>
                    <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')`, color: 'var(--c-green)', marginLeft: 'auto' }} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  )
}
