import { ARTICLES } from '../data/articles'
import { ARTICLES_EN } from '../data/en/articles'
import { products } from '../data/products'
import type { Lang } from './i18n'
import type { Article, Audience, Bi, Product } from './types'

/** Under-20 visitors (and anyone who hasn't answered yet) never see alcohol or articles about it */
export function visibleProducts(audience: Audience | null, lang: Lang = 'th'): Product[] {
  const all = products(lang)
  return audience === 'adult' ? all : all.filter((p) => !p.alcohol)
}

/** The article with its English text laid over the Thai when the page is in English */
export function localArticle(a: Article, lang: Lang = 'th'): Article {
  const en = lang === 'en' ? ARTICLES_EN[a.slug] : undefined
  return en ? { ...a, ...en } : a
}

export function articleBySlug(slug: string, lang: Lang = 'th'): Article | undefined {
  const a = ARTICLES.find((x) => x.slug === slug)
  return a && localArticle(a, lang)
}

export function visibleArticles(audience: Audience | null, lang: Lang = 'th'): Article[] {
  const list = audience === 'adult' ? ARTICLES : ARTICLES.filter((a) => !a.adultOnly)
  return [...list].sort((a, b) => b.date.localeCompare(a.date)).map((a) => localArticle(a, lang))
}

/** Article categories; news first, since the page is "articles and news" (UC07) */
export const CATEGORY_LABEL: Record<Article['category'], Bi> = {
  news: { th: 'ข่าว', en: 'News' },
  story: { th: 'เรื่องเล่าอีสาน', en: 'Isan stories' },
  rice: { th: 'เรื่องข้าว', en: 'Rice' },
  food: { th: 'กับข้าว', en: 'Food' },
  sato: { th: 'รู้จักสาโท', en: 'About sato' },
}

export function categoryLabel(c: Article['category'], lang: Lang = 'th'): string {
  return CATEGORY_LABEL[c][lang]
}
