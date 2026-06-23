'use client'

import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { useLang } from '@/contexts/LangContext'
import { t } from '@/lib/i18n'
import type { Stat } from '@/lib/types'

interface Props {
  stats: Stat[]
}

const TIMELINE = [
  { year: '2020', title: { fr: 'Fondation', en: 'Founded' }, desc: { fr: "Création de Worketyamo à Yaoundé avec une première promotion de 12 étudiants en développement web.", en: "Worketyamo founded in Yaoundé with a first cohort of 12 web development students." } },
  { year: '2021', title: { fr: 'Cloud & DevOps', en: 'Cloud & DevOps' }, desc: { fr: "Lancement du parcours Cloud & DevOps avec préparation aux certifications AWS.", en: "Launch of the Cloud & DevOps track with AWS certification preparation." } },
  { year: '2022', title: { fr: 'Énergie solaire', en: 'Solar power' }, desc: { fr: "Installation d'un système solaire anti-délestage pour garantir la continuité des cours.", en: "Installation of solar anti-outage system for uninterrupted training." } },
  { year: '2023', title: { fr: '200 diplômés', en: '200 graduates' }, desc: { fr: "200 étudiants formés avec succès et 300 certifications et attestations décernées.", en: "200 students successfully trained and 300 certifications and credentials awarded." } },
  { year: '2024', title: { fr: 'Expansion', en: 'Expansion' }, desc: { fr: "Nouveaux programmes courts (Python, Cybersécurité) et renforcement du réseau d'entreprises partenaires.", en: "New short courses (Python, Cybersecurity) and expanded partner company network." } },
]

const VALUES = [
  { no: '01', fr: 'Pratique', en: 'Hands-on', desc: { fr: "Chaque module débouche sur un livrable réel, pas sur une évaluation théorique.", en: "Every module ends with a real deliverable, not a theoretical evaluation." } },
  { no: '02', fr: 'Excellence', en: 'Excellence', desc: { fr: "Standards professionnels, encadrement par des ingénieurs en activité.", en: "Professional standards, guided by working engineers." } },
  { no: '03', fr: 'Accessibilité', en: 'Accessibility', desc: { fr: "Initiative éducative à but non lucratif : l'accès à la formation ne doit pas être un privilège.", en: "Non-profit educational initiative: access to training should not be a privilege." } },
  { no: '04', fr: 'Communauté', en: 'Community', desc: { fr: "Un réseau d'alumni actif qui s'entraide et s'ouvre sur l'écosystème tech.", en: "An active alumni network that supports each other and opens onto the tech ecosystem." } },
  { no: '05', fr: 'Innovation', en: 'Innovation', desc: { fr: "Des programmes en phase avec les technologies et les besoins réels du marché.", en: "Programs aligned with technologies and the real needs of the market." } },
]

export default function AProposClient({ stats }: Props) {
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
            <span>{lang === 'fr' ? 'À propos' : 'About'}</span>
          </div>
          <div className="phead__eyebrow">{lang === 'fr' ? 'Notre histoire' : 'Our story'}</div>
          <h1>
            {lang === 'fr' ? (
              <>Former <b>l'Afrique</b><br />au <span className="accent">numérique</span></>
            ) : (
              <>Training <b>Africa</b><br />for <span className="accent">tech</span></>
            )}
          </h1>
          <p className="phead__sub">
            {lang === 'fr'
              ? "Worketyamo est l'académie IT d'IT Engineering Factory. Depuis 2020, nous formons des développeurs et ingénieurs cloud à Yaoundé, Cameroun."
              : "Worketyamo is the IT academy of IT Engineering Factory. Since 2020, we've been training developers and cloud engineers in Yaoundé, Cameroon."}
          </p>
        </div>
      </header>

      {/* Mission */}
      <section className="section">
        <div className="wrap">
          <div className="mission reveal">
            <div>
              <div className="eyebrow">{lang === 'fr' ? 'Notre mission' : 'Our mission'}</div>
              <h2 className="section-title">
                {lang === 'fr' ? "Combler le déficit de compétences IT" : "Closing the IT skills gap"}
              </h2>
              <p className="section-intro">
                {lang === 'fr'
                  ? "L'Afrique manque d'ingénieurs et de développeurs formés aux standards actuels. Worketyamo répond à ce défi en offrant des formations intensives, pratiques et reconnues par le marché."
                  : "Africa lacks engineers and developers trained to current standards. Worketyamo addresses this challenge by offering intensive, practical training recognized by the market."}
              </p>
              <p className="section-intro" style={{ marginTop: '16px' }}>
                {lang === 'fr'
                  ? "Initiative éducative à but non lucratif portée par IT Engineering Factory, notre priorité est l'impact social : nous voulons que chaque étudiant puisse accéder à une formation de qualité, indépendamment de son background."
                  : "A non-profit educational initiative backed by IT Engineering Factory, our priority is social impact: we want every student to access quality training, regardless of their background."}
              </p>
            </div>
            <div className="abt-stats">
              {stats.map(s => (
                <div key={s.id} className="abt-stat">
                  <div className="abt-stat__n">
                    {s.n}<span className="abt-stat__s">{s.suffix}</span>
                  </div>
                  <div className="abt-stat__l">{t(s.label, lang)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">{lang === 'fr' ? 'Timeline' : 'Timeline'}</div>
            <h2 className="section-title">
              {lang === 'fr' ? "Notre parcours" : "Our journey"}
            </h2>
          </div>
          <div className="timeline">
            {TIMELINE.map((item, i) => (
              <div key={i} className="tl-row">
                <div className="tl-year">{item.year}</div>
                <div className="tl-body">
                  <h4>{lang === 'fr' ? item.title.fr : item.title.en}</h4>
                  <p>{lang === 'fr' ? item.desc.fr : item.desc.en}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section--layer">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">{lang === 'fr' ? 'Valeurs' : 'Values'}</div>
            <h2 className="section-title">
              {lang === 'fr' ? "Ce qui nous guide" : "What guides us"}
            </h2>
          </div>
          <div className="values-grid">
            {VALUES.map(v => (
              <div key={v.no} className="value">
                <div className="value__no">{v.no}</div>
                <h4>{lang === 'fr' ? v.fr : v.en}</h4>
                <p>{lang === 'fr' ? v.desc.fr : v.desc.en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta section--tight">
        <div className="wrap">
          <div className="cta__in">
            <div>
              <h2><b>{lang === 'fr' ? 'Rejoignez l\'aventure' : 'Join the adventure'}</b></h2>
              <p>
                {lang === 'fr'
                  ? "Candidatez à nos prochaines promotions. Les candidatures sont ouvertes en continu."
                  : "Apply to our upcoming cohorts. Applications are open year-round."}
              </p>
            </div>
            <div className="cta__actions">
              <Link href="/candidature" className="btn btn--orange">
                {lang === 'fr' ? 'Candidater' : 'Apply'}
                <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')` }} />
              </Link>
              <Link href="/programmes" className="btn btn--on-dark">
                {lang === 'fr' ? 'Nos programmes' : 'Our programs'}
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
