'use client'

import { useState } from 'react'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { useLang } from '@/contexts/LangContext'

function Ico({ name, size = 20 }: { name: string; size?: number }) {
  return <span className="ico" style={{ ['--m' as string]: `url('/icons/${name}.svg')`, width: size, height: size }} />
}

export default function CandidaturePage() {
  const { lang } = useLang()
  const fr = lang === 'fr'

  const [form, setForm] = useState({
    firstname: '', lastname: '', email: '', phone: '',
    city: '', age: '', program: '', format: '', level: '',
    motivation: '', portfolio: '', consent: false,
  })
  const [invalid, setInvalid] = useState<Set<string>>(new Set())
  const [progsError, setProgsError] = useState(false)
  const [consentError, setConsentError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const set = (k: string, v: string | boolean) => {
    setForm(f => ({ ...f, [k]: v }))
    setInvalid(s => { const n = new Set(s); n.delete(k); return n })
    if (k === 'program') setProgsError(false)
    if (k === 'consent') setConsentError(false)
  }

  const isEmail = (v: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const bad = new Set<string>()
    const required = ['firstname', 'lastname', 'email', 'phone', 'motivation'] as const
    required.forEach(k => {
      const v = form[k] as string
      if (!v.trim() || (k === 'email' && !isEmail(v))) bad.add(k)
    })
    setInvalid(bad)
    const noProgram = !form.program
    const noConsent = !form.consent
    setProgsError(noProgram)
    setConsentError(noConsent)
    if (bad.size > 0 || noProgram || noConsent) return

    setLoading(true)
    setSubmitError('')
    try {
      const res = await fetch('/api/candidatures', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${form.firstname.trim()} ${form.lastname.trim()}`.trim(),
          email: form.email,
          phone: form.phone,
          program: form.program,
          format: form.format,
          level: form.level,
          city: form.city,
          portfolio: form.portfolio,
          motivation: form.motivation,
        }),
      })
      if (!res.ok) throw new Error(await res.text())
      setSuccess(true)
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : (fr ? 'Une erreur est survenue.' : 'An error occurred.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Nav />

      <header className="phead">
        <div className="phead__bg" />
        <div className="phead__in">
          <div className="crumbs">
            <Link href="/">{fr ? 'Accueil' : 'Home'}</Link>
            <Ico name="chevron--right" size={14} />
            <span>{fr ? 'Candidature' : 'Apply'}</span>
          </div>
          <div className="phead__eyebrow">{fr ? 'Candidature étudiant' : 'Student application'}</div>
          <h1>
            {fr
              ? <>Postulez et <span className="accent">construisez</span> votre avenir tech.</>
              : <>Apply and <span className="accent">build</span> your tech future.</>}
          </h1>
          <p className="phead__sub">
            {fr
              ? "Quelques minutes suffisent. Remplissez le formulaire ci-dessous : notre équipe revient vers vous pour la suite du processus d'admission."
              : "It only takes a few minutes. Fill in the form below: our team will get back to you with the next admission steps."}
          </p>
        </div>
      </header>

      <section className="section" id="form">
        <div className="wrap">
          {success ? (
            <div className="success">
              <div className="success__ico"><Ico name="checkmark--filled" size={64} /></div>
              <h2>{fr ? 'Candidature envoyée !' : 'Application sent!'}</h2>
              <p>
                {fr
                  ? <>Merci <b>{form.firstname} !</b> Nous avons bien reçu votre candidature. Notre équipe l'étudie et revient vers vous sous 5 jours ouvrés à l'adresse indiquée.</>
                  : <>Thank you <b>{form.firstname}!</b> We've received your application. Our team is reviewing it and will get back to you within 5 business days at the address you provided.</>}
              </p>
              <div className="success__actions">
                <Link href="/" className="btn btn--apply">
                  {fr ? "Retour à l'académie" : 'Back to the academy'}
                  <Ico name="arrow--right" size={18} />
                </Link>
                <Link href="/parcours" className="btn btn--ghost">
                  {fr ? 'Revoir les parcours' : 'Review the tracks'}
                  <Ico name="launch" size={18} />
                </Link>
              </div>
            </div>
          ) : (
            <div className="apply">
              {/* FORM */}
              <form onSubmit={handleSubmit} noValidate>

                {/* 01 — Vos informations */}
                <div className="fsec fsec--first">
                  <div className="fsec__h">
                    <span className="fsec__n">01</span>
                    <h2>{fr ? 'Vos informations' : 'Your details'}</h2>
                  </div>
                  <div className="frow">
                    <div className="field">
                      <label htmlFor="firstname">{fr ? 'Prénom' : 'First name'} <span className="req">*</span></label>
                      <input
                        id="firstname" name="firstname" type="text" required autoComplete="given-name"
                        className={invalid.has('firstname') ? 'invalid' : ''}
                        value={form.firstname} onChange={e => set('firstname', e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="lastname">{fr ? 'Nom' : 'Last name'} <span className="req">*</span></label>
                      <input
                        id="lastname" name="lastname" type="text" required autoComplete="family-name"
                        className={invalid.has('lastname') ? 'invalid' : ''}
                        value={form.lastname} onChange={e => set('lastname', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="frow">
                    <div className="field">
                      <label htmlFor="email">{fr ? 'Adresse e-mail' : 'Email address'} <span className="req">*</span></label>
                      <input
                        id="email" name="email" type="email" required autoComplete="email" placeholder="vous@email.com"
                        className={invalid.has('email') ? 'invalid' : ''}
                        value={form.email} onChange={e => set('email', e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="phone">{fr ? 'Téléphone (WhatsApp)' : 'Phone (WhatsApp)'} <span className="req">*</span></label>
                      <input
                        id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="+237 …"
                        className={invalid.has('phone') ? 'invalid' : ''}
                        value={form.phone} onChange={e => set('phone', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="frow">
                    <div className="field">
                      <label htmlFor="city">{fr ? 'Ville' : 'City'}</label>
                      <input
                        id="city" name="city" type="text" autoComplete="address-level2" placeholder="Yaoundé"
                        value={form.city} onChange={e => set('city', e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="age">{fr ? "Tranche d'âge" : 'Age range'}</label>
                      <select id="age" name="age" value={form.age} onChange={e => set('age', e.target.value)}>
                        <option value="" disabled>— {fr ? 'Sélectionnez' : 'Select'} —</option>
                        <option value="-18">&lt; 18</option>
                        <option value="18-24">18–24</option>
                        <option value="25-34">25–34</option>
                        <option value="35+">35+</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 02 — Le parcours visé */}
                <div className="fsec">
                  <div className="fsec__h">
                    <span className="fsec__n">02</span>
                    <h2>{fr ? 'Le parcours visé' : 'Your chosen track'}</h2>
                  </div>
                  <div className="field field--full">
                    <label>{fr ? 'Quel parcours vous intéresse ?' : 'Which track interests you?'} <span className="req">*</span></label>
                    <div className="progs" style={progsError ? { outline: '2px solid var(--cds-support-error)', outlineOffset: '4px' } : {}}>
                      {[
                        { value: 'Développement Web Fullstack', pt: { fr: 'Dév. Web Fullstack', en: 'Fullstack Web' }, pd: { fr: 'Front-end, back-end & projets réels', en: 'Front-end, back-end & real projects' } },
                        { value: 'Cloud & DevOps', pt: { fr: 'Cloud & DevOps', en: 'Cloud & DevOps' }, pd: { fr: 'AWS, CI/CD & certifications', en: 'AWS, CI/CD & certifications' } },
                        { value: 'À déterminer', pt: { fr: 'Je ne sais pas encore', en: 'Not sure yet' }, pd: { fr: 'Conseillez-moi selon mon profil', en: 'Advise me based on my profile' } },
                      ].map(p => (
                        <div key={p.value} className="prog">
                          <input
                            type="radio" id={`p-${p.value}`} name="program" value={p.value}
                            checked={form.program === p.value}
                            onChange={() => set('program', p.value)}
                          />
                          <label htmlFor={`p-${p.value}`}>
                            <span className="pt">{fr ? p.pt.fr : p.pt.en}</span>
                            <span className="pd">{fr ? p.pd.fr : p.pd.en}</span>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="frow">
                    <div className="field">
                      <label htmlFor="format">{fr ? 'Format souhaité' : 'Preferred format'}</label>
                      <select id="format" name="format" value={form.format} onChange={e => set('format', e.target.value)}>
                        <option value="" disabled>— {fr ? 'Sélectionnez' : 'Select'} —</option>
                        <option value="continue">{fr ? 'Formation continue (soir & week-end)' : 'Continuous training (evening & weekend)'}</option>
                        <option value="bootcamp">{fr ? 'Bootcamp intensif' : 'Intensive bootcamp'}</option>
                        <option value="online">{fr ? 'Cours en ligne' : 'Online course'}</option>
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="level">{fr ? 'Niveau actuel' : 'Current level'}</label>
                      <select id="level" name="level" value={form.level} onChange={e => set('level', e.target.value)}>
                        <option value="" disabled>— {fr ? 'Sélectionnez' : 'Select'} —</option>
                        <option value="debutant">{fr ? 'Débutant complet' : 'Complete beginner'}</option>
                        <option value="notions">{fr ? 'Quelques notions' : 'Some knowledge'}</option>
                        <option value="intermediaire">{fr ? 'Intermédiaire' : 'Intermediate'}</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 03 — Votre motivation */}
                <div className="fsec">
                  <div className="fsec__h">
                    <span className="fsec__n">03</span>
                    <h2>{fr ? 'Votre motivation' : 'Your motivation'}</h2>
                  </div>
                  <div className="field field--full">
                    <label htmlFor="motivation">
                      {fr ? 'Pourquoi souhaitez-vous rejoindre Worketyamo ?' : 'Why do you want to join Worketyamo?'} <span className="req">*</span>
                    </label>
                    <textarea
                      id="motivation" name="motivation" required
                      className={invalid.has('motivation') ? 'invalid' : ''}
                      placeholder={fr ? "Ex. : Je veux me reconvertir dans le développement web et construire des applications utiles…" : "E.g.: I want to switch to web development and build useful applications…"}
                      value={form.motivation} onChange={e => set('motivation', e.target.value)}
                    />
                    <div className="help">{fr ? 'Quelques phrases sur votre objectif et ce qui vous motive.' : 'A few sentences on your goal and what drives you.'}</div>
                  </div>
                  <div className="field field--full">
                    <label htmlFor="portfolio">{fr ? 'Lien (GitHub, portfolio, LinkedIn) — optionnel' : 'Link (GitHub, portfolio, LinkedIn) — optional'}</label>
                    <input
                      id="portfolio" name="portfolio" type="url" placeholder="https://"
                      value={form.portfolio} onChange={e => set('portfolio', e.target.value)}
                    />
                  </div>
                  <div className="field field--full">
                    <div className="consent" style={consentError ? { color: 'var(--cds-text-error)' } : {}}>
                      <input
                        type="checkbox" id="consent" name="consent" required
                        checked={form.consent} onChange={e => set('consent', e.target.checked)}
                      />
                      <label htmlFor="consent">
                        {fr
                          ? "J'accepte que Worketyamo traite mes informations pour étudier ma candidature."
                          : 'I agree that Worketyamo may process my information to review my application.'}
                      </label>
                    </div>
                  </div>
                </div>

                <div className="fsubmit">
                  <button type="submit" className="btn btn--apply" disabled={loading}>
                    {loading
                      ? (fr ? 'Envoi…' : 'Sending…')
                      : (fr ? 'Envoyer ma candidature' : 'Submit my application')}
                    {!loading && <Ico name="arrow--right" size={18} />}
                  </button>
                  <span className="fnote">{fr ? 'Réponse sous 5 jours ouvrés.' : 'Reply within 5 business days.'}</span>
                  {(invalid.size > 0 || progsError || consentError || submitError) && (
                    <span className="ferr" role="alert">
                      <Ico name="close" size={16} />
                      {submitError || (fr
                        ? 'Vérifiez les champs surlignés en rouge, puis renvoyez votre candidature.'
                        : 'Check the fields highlighted in red, then submit your application again.')}
                    </span>
                  )}
                </div>
              </form>

              {/* ASIDE */}
              <aside>
                <div className="aside-card">
                  <h3>{fr ? "Le processus d'admission" : 'The admission process'}</h3>
                  <ul className="steps">
                    <li>
                      <span className="sn">01</span>
                      <span className="st"><b>{fr ? 'Candidature' : 'Application'}</b>{fr ? 'Vous remplissez ce formulaire.' : 'You fill in this form.'}</span>
                    </li>
                    <li>
                      <span className="sn">02</span>
                      <span className="st"><b>{fr ? 'Échange' : 'Conversation'}</b>{fr ? 'Un entretien pour comprendre vos objectifs.' : 'A chat to understand your goals.'}</span>
                    </li>
                    <li>
                      <span className="sn">03</span>
                      <span className="st"><b>{fr ? 'Orientation' : 'Guidance'}</b>{fr ? 'Nous validons ensemble le parcours adapté.' : 'Together we confirm the right track.'}</span>
                    </li>
                    <li>
                      <span className="sn">04</span>
                      <span className="st"><b>{fr ? 'Inscription' : 'Enrollment'}</b>{fr ? 'Vous rejoignez la prochaine cohorte.' : 'You join the next cohort.'}</span>
                    </li>
                  </ul>
                  <div className="aside-meta">
                    <div className="row">
                      <Ico name="email" size={18} />
                      <a href="mailto:contact@worketyamo.com">contact@worketyamo.com</a>
                    </div>
                    <div className="row">
                      <Ico name="mobile" size={18} />
                      <a href="tel:+237655193530">+237 655 193 530</a>
                    </div>
                    <div className="row">
                      <Ico name="location" size={18} />
                      <span>Yaoundé, {fr ? 'Cameroun' : 'Cameroon'}</span>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  )
}
