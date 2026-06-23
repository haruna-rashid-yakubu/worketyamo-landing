'use client'

import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { useLang } from '@/contexts/LangContext'
import { t } from '@/lib/i18n'
import type { Program } from '@/lib/types'

interface Props {
  program: Program
}

export default function ProgramDetailClient({ program }: Props) {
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
            <Link href="/programmes">{lang === 'fr' ? 'Programmes' : 'Programs'}</Link>
            <span className="ico" style={{ ['--m' as string]: `url('/icons/chevron--right.svg')` }} />
            <span>{t(program.title, lang)}</span>
          </div>
          <div className="phead__eyebrow">{t(program.tag, lang)}</div>
          <h1><b>{t(program.title, lang)}</b></h1>
          <p className="phead__sub">{t(program.tagline, lang)}</p>
          <div style={{ display: 'flex', gap: '24px', marginTop: '28px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)' }}>
              <span style={{ color: 'var(--c-green-bright)', fontWeight: 600 }}>
                {lang === 'fr' ? 'Durée' : 'Duration'}:{' '}
              </span>
              {t(program.duration, lang)}
            </span>
            <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)' }}>
              <span style={{ color: 'var(--c-green-bright)', fontWeight: 600 }}>
                {lang === 'fr' ? 'Niveau' : 'Level'}:{' '}
              </span>
              {t(program.level, lang)}
            </span>
            <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)' }}>
              <span style={{ color: 'var(--c-green-bright)', fontWeight: 600 }}>
                {lang === 'fr' ? 'Format' : 'Format'}:{' '}
              </span>
              {t(program.format, lang)}
            </span>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <div className="prog-detail">
            <div>
              {/* Overview */}
              <div>
                <div className="eyebrow">{lang === 'fr' ? 'Présentation' : 'Overview'}</div>
                <h2 className="section-title" style={{ fontSize: '28px' }}>
                  {lang === 'fr' ? 'Le programme' : 'The program'}
                </h2>
                <p className="section-intro" style={{ fontSize: '17px' }}>
                  {t(program.overview, lang)}
                </p>
              </div>

              {/* Objectives */}
              <div style={{ marginTop: '48px' }}>
                <div className="eyebrow">{lang === 'fr' ? 'Objectifs' : 'Objectives'}</div>
                <h2 className="section-title" style={{ fontSize: '24px' }}>
                  {lang === 'fr' ? "Ce que vous apprendrez" : "What you'll learn"}
                </h2>
                <ul style={{ marginTop: '24px', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {program.objectives.map((obj, i) => (
                    <li key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '16px', color: 'var(--c-text-2)' }}>
                      <span className="ico" style={{ ['--m' as string]: `url('/icons/checkmark--filled.svg')`, color: 'var(--c-green)', flexShrink: 0, marginTop: '2px' }} />
                      {t(obj, lang)}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Modules */}
              <div style={{ marginTop: '48px' }}>
                <div className="eyebrow">{lang === 'fr' ? 'Programme' : 'Curriculum'}</div>
                <h2 className="section-title" style={{ fontSize: '24px' }}>
                  {lang === 'fr' ? 'Modules' : 'Modules'}
                </h2>
                <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {program.modules.map((mod, i) => (
                    <div key={i} style={{ border: '1px solid var(--c-border)', padding: '24px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                        <span style={{ fontFamily: 'var(--cds-font-mono)', fontSize: '13px', color: 'var(--c-green-text)', fontWeight: 600 }}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <h3 style={{ fontSize: '17px', fontWeight: 600, color: 'var(--c-blue-900)' }}>
                          {t(mod.title, lang)}
                        </h3>
                      </div>
                      <ul style={{ padding: 0, margin: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {mod.items.map((item, j) => (
                          <li key={j} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '14.5px', color: 'var(--c-text-2)' }}>
                            <span className="ico" style={{ ['--m' as string]: `url('/icons/checkmark.svg')`, color: 'var(--c-green)', flexShrink: 0, marginTop: '2px', width: '16px', height: '16px' }} />
                            {t(item, lang)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Careers */}
              <div style={{ marginTop: '48px' }}>
                <div className="eyebrow">{lang === 'fr' ? 'Débouchés' : 'Careers'}</div>
                <h2 className="section-title" style={{ fontSize: '24px' }}>
                  {lang === 'fr' ? 'Métiers visés' : 'Target roles'}
                </h2>
                <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {program.careers.map((c, i) => (
                    <span key={i} className="tag tag--soft">{t(c, lang)}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="prog-detail__sidebar">
              <div style={{ border: '1px solid var(--c-border)', background: '#fff', padding: '32px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--c-blue-900)', marginBottom: '24px' }}>
                  {lang === 'fr' ? 'Infos pratiques' : 'Practical info'}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    { label: lang === 'fr' ? 'Durée' : 'Duration', value: t(program.duration, lang) },
                    { label: lang === 'fr' ? 'Niveau' : 'Level', value: t(program.level, lang) },
                    { label: lang === 'fr' ? 'Format' : 'Format', value: t(program.format, lang) },
                    { label: lang === 'fr' ? 'Certification' : 'Credential', value: t(program.certification, lang) },
                  ].map(item => (
                    <div key={item.label} style={{ paddingBottom: '16px', borderBottom: '1px solid var(--c-border)' }}>
                      <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--c-text-3)' }}>
                        {item.label}
                      </div>
                      <div style={{ fontSize: '15px', color: 'var(--c-blue-900)', marginTop: '6px', fontWeight: 500 }}>
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: '24px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--c-blue-900)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    {lang === 'fr' ? 'Public cible' : 'Target audience'}
                  </h4>
                  <p style={{ fontSize: '14px', color: 'var(--c-text-2)', lineHeight: 1.6 }}>
                    {t(program.audience, lang)}
                  </p>
                </div>
                <div style={{ marginTop: '24px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--c-blue-900)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    {lang === 'fr' ? 'Prérequis' : 'Prerequisites'}
                  </h4>
                  <ul style={{ padding: 0, margin: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {program.prerequisites.map((p, i) => (
                      <li key={i} style={{ fontSize: '14px', color: 'var(--c-text-2)', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                        <span className="ico" style={{ ['--m' as string]: `url('/icons/checkmark.svg')`, color: 'var(--c-green)', flexShrink: 0, width: '16px', height: '16px', marginTop: '2px' }} />
                        {t(p, lang)}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href="/candidature" className="btn btn--orange" style={{ marginTop: '28px', width: '100%', justifyContent: 'space-between' }}>
                  {lang === 'fr' ? 'Candidater à ce programme' : 'Apply for this program'}
                  <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')` }} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
