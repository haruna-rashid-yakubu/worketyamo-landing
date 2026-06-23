'use client'

import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { useLang } from '@/contexts/LangContext'
import { t } from '@/lib/i18n'
import type { Testimonial } from '@/lib/types'

interface Props {
  testimonials: Testimonial[]
}

function Ico({ name, size = 20 }: { name: string; size?: number }) {
  return <span className="ico" style={{ ['--m' as string]: `url('/icons/${name}.svg')`, width: size, height: size }} />
}

export default function TemoignagesClient({ testimonials }: Props) {
  const { lang } = useLang()
  const fr = lang === 'fr'

  const featured = testimonials.find(t => t.featured) ?? testimonials[0]
  const rest = testimonials.filter(t => t !== featured)

  return (
    <>
      <Nav />

      <header className="phead">
        <div className="phead__bg" />
        <div className="phead__in reveal">
          <div className="crumbs">
            <Link href="/">{fr ? 'Accueil' : 'Home'}</Link>
            <span className="ico" style={{ ['--m' as string]: `url('/icons/chevron--right.svg')` }} />
            <span>{fr ? 'Témoignages' : 'Stories'}</span>
          </div>
          <div className="phead__eyebrow">{fr ? 'Témoignages' : 'Success stories'}</div>
          <h1>
            {fr
              ? <>Leurs parcours, <span className="accent">leurs mots</span>.</>
              : <>Their journeys, <span className="accent">in their words</span>.</>}
          </h1>
          <p className="phead__sub">
            {fr
              ? "Des étudiants qui sont passés de la curiosité à l'emploi. Voici ce qu'ils retiennent de leur passage à Worketyamo."
              : "Students who went from curiosity to employment. Here's what they take away from their time at Worketyamo."}
          </p>
        </div>
      </header>

      {/* Stats band */}
      <section className="statband section--tight">
        <div className="wrap">
          <div className="statband__grid reveal">
            <div className="statband__cell">
              <div className="n">200<span>+</span></div>
              <div className="l">{fr ? 'Étudiants formés avec succès' : 'Students successfully trained'}</div>
            </div>
            <div className="statband__cell">
              <div className="n">300<span>+</span></div>
              <div className="l">{fr ? 'Certifications décernées' : 'Certifications awarded'}</div>
            </div>
            <div className="statband__cell">
              <div className="n">2</div>
              <div className="l">{fr ? "Parcours phares vers l'emploi" : 'Flagship tracks to employment'}</div>
            </div>
            <div className="statband__cell">
              <div className="n">2020</div>
              <div className="l">{fr ? 'À former des talents depuis' : 'Training talent since'}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured testimonial */}
      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="eyebrow">{fr ? 'Histoire à la une' : 'Featured story'}</div>
            <h2 className="section-title">
              {fr ? "De l'académie à l'équipe." : 'From academy to team.'}
            </h2>
          </div>
          <div className="feat reveal">
            <div className="feat__media">
              <img src="/img/students-side-view.webp" alt={fr ? 'Étudiant Worketyamo' : 'Worketyamo student'} />
              <div className="feat__badge">
                <div className="k">{fr ? 'Parcours' : 'Track'}</div>
                <div className="v">{t(featured.track, lang)}</div>
              </div>
            </div>
            <div className="feat__body">
              <p className="feat__quote">{t(featured.quote, lang)}</p>
              <div className="feat__who">
                <div className="feat__avatar">
                  <Ico name="user--avatar" size={26} />
                </div>
                <div>
                  <div className="feat__name">{featured.name}</div>
                  <div className="feat__role">{t(featured.role, lang)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial grid */}
      {rest.length > 0 && (
        <section className="section section--layer">
          <div className="wrap">
            <div className="section-head reveal">
              <div className="eyebrow">{fr ? 'Ils témoignent' : 'In their words'}</div>
              <h2 className="section-title">
                {fr ? 'Ce que disent nos étudiants.' : 'What our students say.'}
              </h2>
            </div>
            <div className="tess reveal">
              {rest.map((tes, i) => (
                <article key={i} className="tes">
                  <div className="tes__tag">{t(tes.track, lang)}</div>
                  <p className="tes__quote">{t(tes.quote, lang)}</p>
                  <div className="tes__who">
                    <div className="tes__avatar">
                      <Ico name="user--avatar" size={22} />
                    </div>
                    <div>
                      <div className="tes__name">{tes.name}</div>
                      <div className="tes__role">{t(tes.role, lang)}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section cta">
        <div className="wrap">
          <div className="cta__in reveal">
            <div>
              <h2>
                {fr
                  ? <>La prochaine histoire, ce sera la <b>vôtre</b>.</>
                  : <>The next story will be <b>yours</b>.</>}
              </h2>
              <p>
                {fr
                  ? "Rejoignez une communauté d'apprenants motivés et construisez les compétences qui font la différence."
                  : "Join a community of motivated learners and build the skills that make a difference."}
              </p>
            </div>
            <div className="cta__actions">
              <Link href="/candidature" className="btn btn--orange">
                {fr ? 'Postuler maintenant' : 'Apply now'}
                <Ico name="arrow--right" size={18} />
              </Link>
              <Link href="/parcours" className="btn btn--on-dark">
                {fr ? 'Voir les parcours' : 'See the tracks'}
                <Ico name="arrow--right" size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
