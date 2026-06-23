import type { Metadata } from 'next'
import { getArticle, getArticles } from '@/lib/data'
import { notFound } from 'next/navigation'
import ArticleClient from './ArticleClient'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) return {}
  return {
    title: article.title.fr,
    description: article.excerpt?.fr ?? article.title.fr,
    alternates: { canonical: `https://worketyamo.com/actualites/${slug}` },
    openGraph: {
      url: `https://worketyamo.com/actualites/${slug}`,
      title: `${article.title.fr} | Worketyamo`,
      description: article.excerpt?.fr ?? article.title.fr,
      type: 'article',
    },
  }
}

export async function generateStaticParams() {
  const articles = await getArticles()
  return articles.map(a => ({ slug: a.slug }))
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) notFound()
  return <ArticleClient article={article} />
}
