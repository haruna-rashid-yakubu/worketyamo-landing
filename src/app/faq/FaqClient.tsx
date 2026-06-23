'use client'

import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { useLang } from '@/contexts/LangContext'
import { t } from '@/lib/i18n'
import type { FaqItem } from '@/lib/types'

interface Props {
  faq: FaqItem[]
}

const GROUP_META: Record<string, { title: { fr: string; en: string }; desc: { fr: string; en: string } }> = {
  Admissions: {
    title: { fr: 'Admissions', en: 'Admissions' },
    desc: {
      fr: "Tout ce qu'il faut savoir sur le processus de candidature et les critères d'admission.",
      en: 'Everything you need to know about the application process and admission criteria.',
    },
  },
  Programmes: {
    title: { fr: 'Programmes', en: 'Programs' },
    desc: {
      fr: 'Contenu des formations, durée, formats et méthodes pédagogiques.',
      en: 'Course content, duration, formats and teaching methods.',
    },
  },
  Certifications: {
    title: { fr: 'Certifications', en: 'Certifications' },
    desc: {
      fr: 'Les certifications que nous préparons et leur valeur sur le marché.',
      en: "The certifications we prepare for and their market value.",
    },
  },
  Pratique: {
    title: { fr: 'Pratique', en: 'Practical' },
    desc: {
      fr: "Informations sur les coûts, le financement et les conditions pratiques.",
      en: 'Information on costs, financing and practical conditions.',
    },
  },
}

export default function FaqClient({ faq }: Props) {
  const { lang } = useLang()
  const fr = lang === 'fr'

  const grouped = faq.reduce<Map<string, { group: { fr: string; en: string }; items: FaqItem[] }>>(
    (map, item) => {
      const key = item.group.fr
      if (!map.has(key)) map.set(key, { group: item.group, items: [] })
      map.get(key)!.items.push(item)
      return map
    },
    new Map()
  )

  return (
    <>
      <Nav />

      <header className="phead">
        <div className="phead__bg" />
        <div className="phead__in reveal">
          <div className="crumbs">
            <Link href="/">{fr ? 'Accueil' : 'Home'}</Link>
            <span className="ico" style={{ ['--m' as string]: `url('/icons/chevron--right.svg')` }} />
            <span>FAQ</span>
          </div>
          <div className="phead__eyebrow">{fr ? 'Questions fréquentes' : 'Frequently asked'}</div>
          <h1>
            {fr
              ? <>Tout ce qu'il faut savoir <span className="accent">avant de postuler</span>.</>
              : <>Everything to know <span className="accent">before you apply</span>.</>}
          </h1>
          <p className="phead__sub">
            {fr
              ? "Admissions, parcours, certifications, coûts et logistique — les réponses aux questions que nous posent le plus souvent les futurs étudiants."
              : "Admissions, tracks, certifications, costs and logistics — answers to the questions future students ask us most."}
          </p>
        </div>
      </header>

      {/* FAQ groups */}
      <section className="section">
        <div className="wrap">
          <div className="faq-groups reveal">
            {Array.from(grouped.entries()).map(([key, { group, items }]) => {
              const meta = GROUP_META[key]
              const groupLabel = fr ? group.fr : group.en
              return (
                <div key={key} className="faq-group">
                  <div className="faq-aside">
                    <div className="faq-aside__k">{groupLabel}</div>
                    <h3>{meta ? (fr ? meta.title.fr : meta.title.en) : groupLabel}</h3>
                    {meta && <p>{fr ? meta.desc.fr : meta.desc.en}</p>}
                  </div>
                  <div className="faq-list">
                    {items.map((item, i) => (
                      <details key={i} className="faq-item">
                        <summary>
                          <span className="faq-item__q">{t(item.q, lang)}</span>
                          <span
                            className="ico faq-item__ico"
                            style={{ ['--m' as string]: `url('/icons/chevron--right.svg')` }}
                          />
                        </summary>
                        <div className="faq-item__a">
                          <p>{t(item.a, lang)}</p>
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Help band */}
      <section className="section section--layer section--tight">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="eyebrow">{fr ? 'Une autre question ?' : 'Another question?'}</div>
            <h2 className="section-title">
              {fr ? 'Nous sommes là pour vous orienter.' : "We're here to point you the right way."}
            </h2>
          </div>
          <div className="helpband reveal">
            <div className="help">
              <span
                className="ico help__ico"
                style={{ ['--m' as string]: `url('/icons/email.svg')` }}
              />
              <h4>{fr ? 'Nous écrire' : 'Email us'}</h4>
              <p>
                {fr
                  ? "Une question sur un parcours ou votre candidature ? Notre équipe vous répond."
                  : 'A question about a track or your application? Our team will reply.'}
              </p>
              <a href="mailto:contact@worketyamo.com">
                contact@worketyamo.com
                <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')` }} />
              </a>
            </div>
            <div className="help">
              <span
                className="ico help__ico"
                style={{ ['--m' as string]: `url('/icons/document.svg')` }}
              />
              <h4>{fr ? 'Explorer les parcours' : 'Explore the tracks'}</h4>
              <p>
                {fr
                  ? 'Comparez nos deux parcours phares et trouvez celui qui correspond à votre objectif.'
                  : 'Compare our two flagship tracks and find the one that fits your goal.'}
              </p>
              <Link href="/parcours">
                {fr ? 'Voir les parcours' : 'See the tracks'}
                <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')` }} />
              </Link>
            </div>
            <div className="help">
              <span
                className="ico help__ico"
                style={{ ['--m' as string]: `url('/icons/help.svg')` }}
              />
              <h4>{fr ? 'Lire les témoignages' : 'Read the stories'}</h4>
              <p>
                {fr
                  ? "Découvrez les parcours de nos anciens étudiants, de la curiosité à l'emploi."
                  : 'Discover the journeys of our alumni, from curiosity to employment.'}
              </p>
              <Link href="/temoignages">
                {fr ? 'Voir les témoignages' : 'See the stories'}
                <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')` }} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta">
        <div className="wrap">
          <div className="cta__in reveal">
            <div>
              <h2>
                {fr
                  ? <>Vous avez les réponses. Place à l'<b>action</b>.</>
                  : <>You've got the answers. Now take <b>action</b>.</>}
              </h2>
              <p>
                {fr
                  ? "Rejoignez une communauté d'apprenants motivés et formez-vous aux compétences qui font la différence. Les inscriptions sont ouvertes."
                  : "Join a community of motivated learners and build the skills that make a difference. Enrollment is open."}
              </p>
            </div>
            <div className="cta__actions">
              <Link href="/candidature" className="btn btn--orange">
                {fr ? 'Postuler maintenant' : 'Apply now'}
                <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')` }} />
              </Link>
              <Link href="/programmes" className="btn btn--on-dark">
                {fr ? 'Voir les programmes' : 'See the programs'}
                <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')` }} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
