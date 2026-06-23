'use client'

import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { useLang } from '@/contexts/LangContext'
import { t } from '@/lib/i18n'
import type { Program } from '@/lib/types'

interface Props {
  programs: Program[]
  featured: Program[]
}

function Ico({ name, size = 20 }: { name: string; size?: number }) {
  return <span className="ico" style={{ ['--m' as string]: `url('/icons/${name}.svg')`, width: size, height: size }} />
}

export default function ParcoursClient({ programs }: Props) {
  const { lang } = useLang()
  const fr = lang === 'fr'

  return (
    <>
      <Nav />

      <header className="phead">
        <div className="phead__bg" />
        <div className="phead__in">
          <div className="crumbs">
            <Link href="/">{fr ? 'Accueil' : 'Home'}</Link>
            <span className="ico" style={{ ['--m' as string]: `url('/icons/chevron--right.svg')` }} />
            <span>{fr ? 'Parcours' : 'Tracks'}</span>
          </div>
          <div className="phead__eyebrow">{fr ? 'Nos programmes' : 'Our programs'}</div>
          <h1>
            {fr
              ? <>Un catalogue de formations, <span className="accent">un seul</span> niveau d'exigence.</>
              : <>A catalog of programs, <span className="accent">one</span> standard of excellence.</>}
          </h1>
          <p className="phead__sub">
            {fr
              ? "Du développement web au cloud, en passant par la data et la cybersécurité — choisissez le programme qui correspond à votre ambition. Chacun mène à des compétences concrètes et recherchées."
              : "From web development to cloud, data and cybersecurity — pick the program that matches your ambition. Each one leads to concrete, in-demand skills."}
          </p>
        </div>
      </header>

      {/* Catalog */}
      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="eyebrow">{fr ? 'Le catalogue' : 'The catalog'}</div>
            <h2 className="section-title">
              {fr ? 'Nos programmes de formation.' : 'Our training programs.'}
            </h2>
            <p className="section-intro">
              {fr
                ? "Cliquez sur un programme pour découvrir son contenu détaillé, ses modules et ses débouchés."
                : "Click a program to explore its detailed content, modules and outcomes."}
            </p>
          </div>
          <div className="prog-cards reveal">
            {programs.map(program => (
              <Link key={program.slug} href={`/programmes/${program.slug}`} className="prog-card">
                {program.featured ? (
                  <div className="prog-card__tag">{fr ? 'Parcours phare' : 'Flagship track'}</div>
                ) : (
                  <div className="prog-card__tag">{t(program.tag, lang)}</div>
                )}
                <h3>{t(program.title, lang)}</h3>
                <p>{t(program.tagline, lang)}</p>
                <div className="prog-card__meta">
                  <span>{t(program.duration, lang)}</span>
                  <span>·</span>
                  <span>{t(program.level, lang)}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="eyebrow">{fr ? 'Les formats' : 'The formats'}</div>
            <h2 className="section-title">
              {fr ? 'Choisissez le rythme qui vous correspond.' : 'Pick the rhythm that fits you.'}
            </h2>
          </div>
          <div className="fmts reveal">
            <article className="fmt">
              <div className="fmt__n">01</div>
              <div className="fmt__main">
                <h3>{fr ? 'Formation continue' : 'Continuous training'}</h3>
                <p>
                  {fr
                    ? "Restez à jour avec les compétences et technologies actuelles. Des cours en soirée et le week-end pour progresser sans interrompre vos études ou votre emploi."
                    : "Stay current with today's skills and technologies. Evening and weekend classes to progress without pausing your studies or job."}
                </p>
                <ul className="fmt__list">
                  <li><Ico name="time" size={15} />{fr ? 'Soir & week-end' : 'Evening & weekend'}</li>
                  <li><Ico name="checkmark" size={15} />{fr ? 'Mentorat régulier' : 'Regular mentoring'}</li>
                  <li><Ico name="checkmark" size={15} />{fr ? 'Progression graduelle' : 'Gradual progression'}</li>
                </ul>
              </div>
              <div className="fmt__aside">
                <div className="fmt__rhythm">{fr ? 'Durée' : 'Duration'}</div>
                <div className="fmt__dur">{fr ? '6–9 mois' : '6–9 months'}</div>
              </div>
            </article>

            <article className="fmt">
              <div className="fmt__n">02</div>
              <div className="fmt__main">
                <h3>{fr ? 'Bootcamps & ateliers' : 'Bootcamps & workshops'}</h3>
                <p>
                  {fr
                    ? "Une immersion rapide et pratique dans un sujet précis. Des sessions intensives où vous appliquez immédiatement vos acquis sur des projets réels, supervisé par des experts."
                    : "Fast, hands-on immersion in a specific topic. Intensive sessions where you immediately apply your skills to real projects, supervised by experts."}
                </p>
                <ul className="fmt__list">
                  <li><Ico name="code" size={15} />{fr ? 'Intensif & immersif' : 'Intensive & immersive'}</li>
                  <li><Ico name="checkmark" size={15} />{fr ? 'Projets réels' : 'Real projects'}</li>
                  <li><Ico name="checkmark" size={15} />{fr ? 'Encadré par des experts' : 'Expert-led'}</li>
                </ul>
              </div>
              <div className="fmt__aside">
                <div className="fmt__rhythm">{fr ? 'Durée' : 'Duration'}</div>
                <div className="fmt__dur">{fr ? '4–10 sem.' : '4–10 wks'}</div>
              </div>
            </article>

            <article className="fmt">
              <div className="fmt__n">03</div>
              <div className="fmt__main">
                <h3>{fr ? 'Cours en ligne' : 'Online courses'}</h3>
                <p>
                  {fr
                    ? "Une formation flexible et accessible à tous. Apprenez à votre rythme, avec des contenus disponibles à tout moment via des plateformes comme Udemy."
                    : "Flexible training accessible to everyone. Learn at your own pace, with content available anytime through platforms like Udemy."}
                </p>
                <ul className="fmt__list">
                  <li><Ico name="launch" size={15} />{fr ? '100% en ligne' : '100% online'}</li>
                  <li><Ico name="checkmark" size={15} />{fr ? 'À votre rythme' : 'Self-paced'}</li>
                  <li><Ico name="checkmark" size={15} />{fr ? 'Accès permanent' : 'Lifetime access'}</li>
                </ul>
              </div>
              <div className="fmt__aside">
                <div className="fmt__rhythm">{fr ? 'Rythme' : 'Pace'}</div>
                <div className="fmt__dur">{fr ? 'Libre' : 'Flexible'}</div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="section section--layer">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="eyebrow">{fr ? 'Comparer' : 'Compare'}</div>
            <h2 className="section-title">
              {fr ? 'Quel format pour quel profil ?' : 'Which format for which profile?'}
            </h2>
          </div>
          <div className="cmp reveal">
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>{fr ? 'Formation continue' : 'Continuous'}</th>
                  <th>{fr ? 'Bootcamp' : 'Bootcamp'}</th>
                  <th>{fr ? 'En ligne' : 'Online'}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>{fr ? 'Rythme' : 'Rhythm'}</th>
                  <td>{fr ? 'Soir & week-end' : 'Evening & weekend'}</td>
                  <td>{fr ? 'Temps plein, intensif' : 'Full-time, intensive'}</td>
                  <td>{fr ? 'Libre, à la demande' : 'Flexible, on demand'}</td>
                </tr>
                <tr>
                  <th>{fr ? 'Durée' : 'Duration'}</th>
                  <td>{fr ? '6 à 9 mois' : '6 to 9 months'}</td>
                  <td>{fr ? '4 à 10 semaines' : '4 to 10 weeks'}</td>
                  <td>{fr ? 'À votre rythme' : 'Self-paced'}</td>
                </tr>
                <tr>
                  <th>{fr ? 'Idéal pour' : 'Ideal for'}</th>
                  <td>{fr ? 'Étudiants & salariés' : 'Students & employees'}</td>
                  <td>{fr ? 'Reconversion rapide' : 'Fast career switch'}</td>
                  <td>{fr ? 'Autodidactes' : 'Self-learners'}</td>
                </tr>
                <tr>
                  <th>{fr ? 'Projets encadrés' : 'Mentored projects'}</th>
                  <td className="yes">{fr ? 'Oui' : 'Yes'}</td>
                  <td className="yes">{fr ? 'Oui' : 'Yes'}</td>
                  <td>{fr ? 'Exercices guidés' : 'Guided exercises'}</td>
                </tr>
                <tr>
                  <th>{fr ? 'Préparation certification' : 'Cert. preparation'}</th>
                  <td className="yes">{fr ? 'Oui' : 'Yes'}</td>
                  <td className="yes">{fr ? 'Oui' : 'Yes'}</td>
                  <td>{fr ? 'Selon le cours' : 'Course-dependent'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Included */}
      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="eyebrow">{fr ? 'Toujours inclus' : 'Always included'}</div>
            <h2 className="section-title">
              {fr ? 'Ce que vous retrouvez dans chaque programme.' : 'What every program gives you.'}
            </h2>
          </div>
          <div className="incl reveal">
            <div className="incl__c">
              <div className="incl__ico"><Ico name="partnership" size={28} /></div>
              <h4>{fr ? 'Mentorat' : 'Mentorship'}</h4>
              <p>
                {fr
                  ? "Un accompagnement par des ingénieurs en activité, pas seulement des cours enregistrés."
                  : "Guidance from working engineers, not just recorded lectures."}
              </p>
            </div>
            <div className="incl__c">
              <div className="incl__ico"><Ico name="code" size={28} /></div>
              <h4>{fr ? 'Projets réels' : 'Real projects'}</h4>
              <p>
                {fr
                  ? "Vous construisez un portfolio concret en travaillant sur des cas proches du terrain."
                  : "You build a concrete portfolio working on real-world cases."}
              </p>
            </div>
            <div className="incl__c">
              <div className="incl__ico"><Ico name="checkmark--filled" size={28} /></div>
              <h4>{fr ? 'Certifications' : 'Certifications'}</h4>
              <p>
                {fr
                  ? "Préparation aux certifications reconnues du marché, dont les parcours AWS."
                  : "Preparation for market-recognized certifications, including AWS tracks."}
              </p>
            </div>
            <div className="incl__c">
              <div className="incl__ico"><Ico name="growth" size={28} /></div>
              <h4>{fr ? "Lien vers l'emploi" : 'Path to employment'}</h4>
              <p>
                {fr
                  ? "Une passerelle vers l'équipe d'IT Engineering Factory et notre réseau d'entreprises."
                  : "A bridge to the IT Engineering Factory team and our network of companies."}
              </p>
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
                  ? <>Pas sûr du bon format ? <b>On vous oriente.</b></>
                  : <>Not sure which format? <b>We'll guide you.</b></>}
              </h2>
              <p>
                {fr
                  ? "Postulez et dites-nous où vous en êtes : nous vous proposons le programme et le parcours adaptés."
                  : "Apply and tell us where you stand: we'll suggest the right program and track."}
              </p>
            </div>
            <div className="cta__actions">
              <Link href="/candidature" className="btn btn--orange">
                {fr ? 'Postuler maintenant' : 'Apply now'}
                <Ico name="arrow--right" size={18} />
              </Link>
              <Link href="/programmes" className="btn btn--on-dark">
                {fr ? 'Voir les formations' : 'See the programs'}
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
