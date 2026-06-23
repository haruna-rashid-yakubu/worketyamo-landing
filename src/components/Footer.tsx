'use client'

import Link from 'next/link'
import { useLang } from '@/contexts/LangContext'
import WktLogo from '@/components/WktLogo'

export default function Footer() {
  const { lang } = useLang()

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <WktLogo anim={false} />
            <p>
              {lang === 'fr'
                ? "L'académie IT d'IT Engineering Factory. Formations pratiques, encadrées par des ingénieurs en activité."
                : 'The IT academy of IT Engineering Factory. Hands-on training, guided by working engineers.'}
            </p>
          </div>

          <div className="footer__col">
            <h5>{lang === 'fr' ? 'Formations' : 'Training'}</h5>
            <Link href="/programmes">{lang === 'fr' ? 'Tous les programmes' : 'All programs'}</Link>
            <Link href="/parcours">{lang === 'fr' ? 'Parcours phares' : 'Flagship tracks'}</Link>
            <Link href="/candidature">{lang === 'fr' ? 'Candidater' : 'Apply'}</Link>
            <Link href="/temoignages">{lang === 'fr' ? 'Témoignages' : 'Testimonials'}</Link>
          </div>

          <div className="footer__col">
            <h5>{lang === 'fr' ? 'Académie' : 'Academy'}</h5>
            <Link href="/a-propos">{lang === 'fr' ? 'À propos' : 'About'}</Link>
            <Link href="/actualites">{lang === 'fr' ? 'Actualités' : 'News'}</Link>
            <Link href="/faq">FAQ</Link>
          </div>

          <div className="footer__col footer__contact">
            <h5>{lang === 'fr' ? 'Contact' : 'Contact'}</h5>
            <div className="row">
              <span className="ico" style={{ ['--m' as string]: `url('/icons/email.svg')` }} />
              <span>contact@worketyamo.com</span>
            </div>
            <div className="row">
              <span className="ico" style={{ ['--m' as string]: `url('/icons/location.svg')` }} />
              <span>{lang === 'fr' ? 'Yaoundé, Cameroun' : 'Yaoundé, Cameroon'}</span>
            </div>
            <div className="row">
              <span className="ico" style={{ ['--m' as string]: `url('/icons/time.svg')` }} />
              <span>{lang === 'fr' ? 'Lun–Ven · 8h–18h' : 'Mon–Fri · 8am–6pm'}</span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Worketyamo · IT Engineering Factory</span>
          <span>{lang === 'fr' ? 'Formation IT au Cameroun' : 'IT Training in Cameroon'}</span>
        </div>
      </div>
    </footer>
  )
}
