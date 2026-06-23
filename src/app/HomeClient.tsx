'use client'

import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { useLang } from '@/contexts/LangContext'
import { t } from '@/lib/i18n'
import type { Stat, Program, Testimonial, Article } from '@/lib/types'

interface Props {
  stats: Stat[]
  programs: Program[]
  testimonials: Testimonial[]
  articles: Article[]
}

const TIMELINE = [
  { year: '2020', title: { fr: 'Fondation', en: 'Founded' }, desc: { fr: "Création de Worketyamo à Yaoundé, avec une première promotion de 12 étudiants en développement web.", en: "Worketyamo was founded in Yaoundé, with a first cohort of 12 students in web development." } },
  { year: '2021', title: { fr: 'Lancement Cloud & DevOps', en: 'Cloud & DevOps launch' }, desc: { fr: "Ouverture du parcours Cloud & DevOps avec préparation aux certifications AWS.", en: "Launch of the Cloud & DevOps track with AWS certification preparation." } },
  { year: '2022', title: { fr: 'Énergie solaire', en: 'Solar power' }, desc: { fr: "Installation d'un système solaire anti-délestage pour garantir la continuité des cours.", en: "Installation of a solar anti-outage system to guarantee continuous training." } },
  { year: '2023', title: { fr: '200 étudiants formés', en: '200 students trained' }, desc: { fr: "Cap des 200 étudiants formés avec succès et 300 certifications décernées.", en: "Milestone of 200 students successfully trained and 300 certifications awarded." } },
  { year: '2024', title: { fr: 'Expansion des programmes', en: 'Program expansion' }, desc: { fr: "Ajout de nouvelles formations courtes (Python, Cybersécurité) et renforcement du programme bootcamp.", en: "Addition of new short courses (Python, Cybersecurity) and enhanced bootcamp program." } },
]

const VALUES = [
  { fr: 'Pratique', en: 'Hands-on', desc: { fr: "On apprend en construisant. Chaque module débouche sur un livrable réel.", en: "We learn by building. Every module ends with a real deliverable." } },
  { fr: 'Excellence', en: 'Excellence', desc: { fr: "Standards professionnels, encadrement d'ingénieurs en activité.", en: "Professional standards, guided by working engineers." } },
  { fr: 'Accessibilité', en: 'Accessibility', desc: { fr: "Initiative éducative à but non lucratif, priorité à l'impact social.", en: "Non-profit educational initiative, social impact first." } },
  { fr: 'Communauté', en: 'Community', desc: { fr: "Un réseau d'alumni actif qui s'entraide et se connecte aux entreprises.", en: "An active alumni network that supports each other and connects to companies." } },
  { fr: 'Innovation', en: 'Innovation', desc: { fr: "Programmes en phase avec les technologies et les besoins du marché africain.", en: "Programs aligned with the technologies and needs of the African market." } },
]

const PROGRAM_FORMATS = [
  {
    n: '01',
    title: { fr: 'Formation Continue', en: 'Continuous Training' },
    obj: { fr: 'Emploi', en: 'Employment' },
    desc: { fr: "Parcours intensifs de 4 à 9 mois. Cours en salle, soirs et week-ends. Idéal pour les actifs qui veulent se reconvertir ou évoluer.", en: "4 to 9-month intensive tracks. Evening and weekend classes. Ideal for working professionals looking to pivot or grow." },
    tags: ['6–9 mois', 'Soirs & week-ends', 'Certification'],
  },
  {
    n: '02',
    title: { fr: 'Bootcamps', en: 'Bootcamps' },
    obj: { fr: 'Immersion', en: 'Immersion' },
    desc: { fr: "Sessions intensives de 4 à 12 semaines, à plein temps. Pour aller vite et livrer vite.", en: "Intensive full-time sessions of 4 to 12 weeks. For those who want to learn fast and ship fast." },
    tags: ['4–12 semaines', 'Temps plein', 'Projet final'],
  },
  {
    n: '03',
    title: { fr: 'Cours en Ligne', en: 'Online Courses' },
    obj: { fr: 'Flexibilité', en: 'Flexibility' },
    desc: { fr: "Modules courts, à votre rythme, accessibles depuis n'importe où. Idéal pour acquérir une compétence précise.", en: "Short modules, at your own pace, accessible from anywhere. Ideal for acquiring a precise skill." },
    tags: ['Votre rythme', 'En ligne', 'Attestation'],
  },
]

const TRACKS = [
  {
    slug: 'developpement-web-fullstack',
    title: { fr: 'Développement Web Fullstack', en: 'Fullstack Web Development' },
    desc: { fr: "Du HTML/CSS aux applications fullstack déployées en production. Le parcours le plus complet pour devenir développeur.", en: "From HTML/CSS to fullstack apps deployed in production. The most complete track to become a developer." },
    tags: ['React', 'Node.js', 'PostgreSQL', 'Git'],
    duration: { fr: '6–9 mois', en: '6–9 months' },
    level: { fr: 'Débutant +', en: 'Beginner +' },
  },
  {
    slug: 'cloud-devops',
    title: { fr: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    desc: { fr: "Déployez, automatisez et opérez des infrastructures cloud robustes. Préparez les certifications AWS les plus reconnues.", en: "Deploy, automate and operate robust cloud infrastructure. Prepare for the most recognized AWS certifications." },
    tags: ['AWS', 'Terraform', 'Docker', 'CI/CD'],
    duration: { fr: '6–9 mois', en: '6–9 months' },
    level: { fr: 'Intermédiaire', en: 'Intermediate' },
  },
]

export default function HomeClient({ stats, programs, testimonials, articles }: Props) {
  const { lang } = useLang()

  return (
    <>
      <Nav />

      {/* HERO */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="hero__in">
          <div>
            <div className="hero__eyebrow">
              {lang === 'fr' ? 'Académie IT · Yaoundé, Cameroun' : 'IT Academy · Yaoundé, Cameroon'}
            </div>
            <h1>
              {lang === 'fr' ? (
                <>Formez-vous aux métiers<br /><b>du <span className="accent">numérique</span></b><br />qui recrutent.</>
              ) : (
                <>Train for the digital<br /><b>careers that <span className="accent">hire.</span></b></>
              )}
            </h1>
            <p className="hero__sub">
              {lang === 'fr'
                ? "Worketyamo forme des développeurs et ingénieurs cloud à travers des programmes intensifs, encadrés par des professionnels en activité."
                : "Worketyamo trains developers and cloud engineers through intensive programs, guided by working professionals."}
            </p>
            <div className="hero__cta">
              <Link href="/candidature" className="btn btn--orange">
                {lang === 'fr' ? "Candidater maintenant" : "Apply now"}
                <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')` }} />
              </Link>
              <Link href="/programmes" className="btn btn--on-dark">
                {lang === 'fr' ? "Voir les programmes" : "View programs"}
                <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')` }} />
              </Link>
            </div>
            <div className="hero__stats">
              {stats.map(s => (
                <div key={s.id} className="hero__stat">
                  <div className="n">{s.n}<span>{s.suffix}</span></div>
                  <div className="l">{t(s.label, lang)}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero__panel">
            <div className="hero__panel-img">
              <img src="/img/presentation-session.webp" alt={lang === 'fr' ? 'Formation en cours — Worketyamo' : 'Training in progress — Worketyamo'} />
            </div>
            <div className="hero__panel-meta">
              <div className="k">{lang === 'fr' ? 'Parcours phare' : 'Flagship track'}</div>
              <div className="v">Cloud & DevOps<br /><span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>AWS Solutions Architect</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="section">
        <div className="wrap">
          <div className="mission reveal">
            <div className="mission__img">
              <img src="/img/students-group.webp" alt={lang === 'fr' ? 'Étudiants en formation à Worketyamo' : 'Students training at Worketyamo'} />
            </div>
            <div className="mission__body">
              <div className="eyebrow">{lang === 'fr' ? 'Notre mission' : 'Our mission'}</div>
              <h2 className="section-title">
                {lang === 'fr'
                  ? "Combler le déficit de compétences IT en Afrique"
                  : "Closing Africa's IT skills gap"}
              </h2>
              <p className="section-intro">
                {lang === 'fr'
                  ? "Worketyamo est l'académie IT d'IT Engineering Factory. Nous formons des développeurs et ingénieurs cloud à travers des programmes axés sur la pratique, encadrés par des ingénieurs en activité, dans un environnement 100 % sécurisé (énergie solaire)."
                  : "Worketyamo is the IT academy of IT Engineering Factory. We train developers and cloud engineers through practice-focused programs, guided by working engineers, in a 100% secured environment (solar power)."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS — FORMATS */}
      <section className="section section--layer" id="programmes">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="eyebrow">{lang === 'fr' ? 'Nos formats' : 'Our formats'}</div>
            <h2 className="section-title">
              {lang === 'fr' ? "Trois façons d'apprendre" : "Three ways to learn"}
            </h2>
            <p className="section-intro">
              {lang === 'fr'
                ? "Choisissez le format qui correspond à votre rythme de vie et à vos objectifs."
                : "Choose the format that fits your lifestyle and goals."}
            </p>
          </div>
          <div className="formules reveal">
            {PROGRAM_FORMATS.map(f => (
              <div key={f.n} className="formule">
                <div className="formule__n">{f.n}</div>
                <h4>{lang === 'fr' ? f.title.fr : f.title.en}</h4>
                <div className="formule__obj">{lang === 'fr' ? f.obj.fr : f.obj.en}</div>
                <p>{lang === 'fr' ? f.desc.fr : f.desc.en}</p>
                <div className="formule__foot">
                  {f.tags.map(tag => (
                    <span key={tag} className="tag tag--soft">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRACKS */}
      <section className="section" id="parcours">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="eyebrow">{lang === 'fr' ? 'Parcours phares' : 'Flagship tracks'}</div>
            <h2 className="section-title">
              {lang === 'fr' ? "Deux parcours pour deux métiers" : "Two tracks for two careers"}
            </h2>
          </div>
          <div className="tracks reveal">
            {TRACKS.map((track, i) => (
              <div key={track.slug} className={`formule formule--dark ${i === 0 ? 'formule--navy' : 'formule--blue'}`}>
                <div className="formule__n">0{i + 1}</div>
                <h4>{lang === 'fr' ? track.title.fr : track.title.en}</h4>
                <p>{lang === 'fr' ? track.desc.fr : track.desc.en}</p>
                <div className="formule__foot">
                  <div className="track__info">
                    <span>{lang === 'fr' ? track.duration.fr : track.duration.en}</span>
                    <span>·</span>
                    <span>{lang === 'fr' ? track.level.fr : track.level.en}</span>
                  </div>
                  {track.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                  <div style={{ marginTop: '20px' }}>
                    <Link href={`/programmes/${track.slug}`} className="btn btn--on-dark btn--sm">
                      {lang === 'fr' ? 'Découvrir le parcours' : 'Explore the track'}
                      <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')` }} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '32px', textAlign: 'center' }}>
            <Link href="/parcours" className="btn btn--ghost">
              {lang === 'fr' ? 'Voir tous les parcours' : 'See all tracks'}
              <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')` }} />
            </Link>
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="statband section--tight">
        <div className="wrap">
          <div className="statband__grid reveal">
            {stats.map(s => (
              <div key={s.id} className="statband__cell">
                <div className="n">{s.n}<span>{s.suffix}</span></div>
                <div className="l">{t(s.label, lang)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HISTORY */}
      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="eyebrow">{lang === 'fr' ? 'Notre histoire' : 'Our history'}</div>
            <h2 className="section-title">
              {lang === 'fr' ? "De la vision à l'impact" : "From vision to impact"}
            </h2>
          </div>
          <div className="timeline reveal">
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


      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head section-head--center reveal">
              <div className="eyebrow eyebrow--center">{lang === 'fr' ? 'Témoignages' : 'Testimonials'}</div>
              <h2 className="section-title">
                {lang === 'fr' ? "Ils ont changé de trajectoire" : "They changed their trajectory"}
              </h2>
            </div>
            <div className="tgrid reveal">
              {testimonials.map((testi, i) => (
                <div key={i} className={`tcard${testi.featured ? ' tcard--featured' : ''}`}>
                  <span className="tcard__track">{t(testi.track, lang)}</span>
                  <p className="tcard__quote">&ldquo;{t(testi.quote, lang)}&rdquo;</p>
                  <div className="tcard__author">
                    <div className="tcard__avatar">
                      <span className="ico" style={{ ['--m' as string]: `url('/icons/user--avatar.svg')` }} />
                    </div>
                    <div>
                      <div className="tcard__name">{testi.name}</div>
                      <div className="tcard__role">{t(testi.role, lang)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '32px', textAlign: 'center' }}>
              <Link href="/temoignages" className="btn btn--ghost">
                {lang === 'fr' ? 'Tous les témoignages' : 'All testimonials'}
                <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')` }} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* VALUES */}
      <section className="section section--layer">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="eyebrow">{lang === 'fr' ? 'Nos valeurs' : 'Our values'}</div>
            <h2 className="section-title">
              {lang === 'fr' ? "Ce qui nous guide" : "What guides us"}
            </h2>
          </div>
          <div className="values-grid reveal">
            {VALUES.map((v, i) => (
              <div key={i} className="value">
                <div className="value__no">0{i + 1}</div>
                <h4>{lang === 'fr' ? v.fr : v.en}</h4>
                <p>{lang === 'fr' ? v.desc.fr : v.desc.en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="section vision">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="eyebrow" style={{ color: 'var(--c-green-bright)' }}>
              {lang === 'fr' ? 'Notre vision' : 'Our vision'}
            </div>
            <h2 className="section-title" style={{ color: '#fff' }}>
              {lang === 'fr'
                ? "Former la prochaine génération d'ingénieurs africains"
                : "Training the next generation of African engineers"}
            </h2>
          </div>
          <div className="vision__grid reveal">
            {[
              { no: 1, title: { fr: 'Impact local', en: 'Local impact' }, body: { fr: "Ancrer la formation tech à Yaoundé pour créer des opportunités sur place, pas seulement à l'export.", en: "Anchoring tech training in Yaoundé to create local opportunities, not just for export." } },
              { no: 2, title: { fr: 'Standard global', en: 'Global standard' }, body: { fr: "Des programmes alignés sur les certifications mondiales et les exigences des équipes tech internationales.", en: "Programs aligned with global certifications and the requirements of international tech teams." } },
              { no: 3, title: { fr: 'Accessibilité', en: 'Accessibility' }, body: { fr: "Une initiative à but non lucratif. L'accès à la formation de qualité ne doit pas être un privilège.", en: "A non-profit initiative. Access to quality training should not be a privilege." } },
              { no: 4, title: { fr: 'Emploi direct', en: 'Direct employment' }, body: { fr: "Nos meilleurs diplômés rejoignent directement IT Engineering Factory ou notre réseau d'entreprises partenaires.", en: "Our top graduates join IT Engineering Factory directly or our partner company network." } },
            ].map(card => (
              <div key={card.no} className="vcard">
                <div className="vcard__no">{String(card.no).padStart(2, '0')}</div>
                <div>
                  <h4>{lang === 'fr' ? card.title.fr : card.title.en}</h4>
                  <p>{lang === 'fr' ? card.body.fr : card.body.en}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST ARTICLES */}
      {articles.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head reveal">
              <div className="eyebrow">{lang === 'fr' ? 'Actualités' : 'News'}</div>
              <h2 className="section-title">
                {lang === 'fr' ? "Dernières nouvelles" : "Latest news"}
              </h2>
            </div>
            <div className="acards reveal">
              {articles.slice(0, 3).map(article => (
                <Link key={article.slug} href={`/actualites/${article.slug}`} className="acard">
                  <span className="acard__cat">{t(article.category, lang)}</span>
                  <h3>{t(article.title, lang)}</h3>
                  <p>{t(article.excerpt, lang)}</p>
                  <div className="acard__date">
                    {new Date(article.date).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                    {' · '}
                    {article.readTime} min
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="cta section--tight">
        <div className="wrap">
          <div className="cta__in reveal">
            <div>
              <h2>
                {lang === 'fr' ? (
                  <><b>Prêt à vous lancer</b> dans le numérique ?</>
                ) : (
                  <><b>Ready to break into</b> tech?</>
                )}
              </h2>
              <p>
                {lang === 'fr'
                  ? "Rejoignez la prochaine promotion. Les candidatures sont ouvertes en continu — notre équipe vous contacte sous 48h."
                  : "Join the next cohort. Applications are open year-round — our team contacts you within 48h."}
              </p>
            </div>
            <div className="cta__actions">
              <Link href="/candidature" className="btn btn--orange">
                {lang === 'fr' ? "Déposer ma candidature" : "Submit my application"}
                <span className="ico" style={{ ['--m' as string]: `url('/icons/arrow--right.svg')` }} />
              </Link>
              <Link href="/programmes" className="btn btn--on-dark">
                {lang === 'fr' ? "Explorer les programmes" : "Explore programs"}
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
