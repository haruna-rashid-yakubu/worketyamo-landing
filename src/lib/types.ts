export type Lang = 'fr' | 'en'

export interface BilingualString {
  fr: string
  en: string
}

export interface Stat {
  id: string
  n: string
  suffix: string
  label: BilingualString
}

export interface ProgramModule {
  title: BilingualString
  items: BilingualString[]
}

export interface Program {
  slug: string
  icon: string
  featured: boolean
  tag: BilingualString
  title: BilingualString
  tagline: BilingualString
  level: BilingualString
  duration: BilingualString
  format: BilingualString
  overview: BilingualString
  objectives: BilingualString[]
  audience: BilingualString
  prerequisites: BilingualString[]
  modules: ProgramModule[]
  certification: BilingualString
  careers: BilingualString[]
}

export interface ArticleBlock {
  type: 'p' | 'h' | 'quote'
  fr: string
  en: string
}

export interface Article {
  slug: string
  category: BilingualString
  date: string
  readTime: number
  author: BilingualString
  title: BilingualString
  excerpt: BilingualString
  body: ArticleBlock[]
}

export interface Testimonial {
  featured: boolean
  track: BilingualString
  name: string
  role: BilingualString
  quote: BilingualString
}

export interface TeamMember {
  name: string
  role: BilingualString
  bio: BilingualString
}

export interface FaqItem {
  group: BilingualString
  q: BilingualString
  a: BilingualString
}

export interface Career {
  title: BilingualString
  kind: string
  type: BilingualString
  team: string
  teamLabel: BilingualString
  icon: string
  location: BilingualString
  email: string
}

export interface CaseStudy {
  cat: string
  catLabel: BilingualString
  sector: BilingualString
  title: BilingualString
  description: BilingualString
  tech: string[]
}

export interface Application {
  id: string
  name: string
  email: string
  phone: string
  program: string
  format: string
  level?: string
  city?: string
  portfolio?: string
  motivation: string
  date: string
  status: 'new' | 'interview' | 'accepted' | 'rejected'
}

export interface SiteContact {
  email: string
  phone: string
  address: BilingualString
  hours: BilingualString
}

export interface WktData {
  version: number
  stats: Stat[]
  programs: Program[]
  articles: Article[]
  testimonials: Testimonial[]
  team: TeamMember[]
  faq: FaqItem[]
  careers: Career[]
  casestudies: CaseStudy[]
  site: {
    contact: SiteContact
    social: { linkedin: string; facebook: string; whatsapp: string }
    applyEmail: string
  }
  applications: Application[]
}
