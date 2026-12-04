import { categoryLabel } from '../lib/catalog'
import { dateBadge, fullDate } from '../lib/format'
import { Link, useLang } from '../lib/i18n'
import type { Article } from '../lib/types'
import { Photo } from './Photo'

export function ArticleCard({ article, headingLevel = 3 }: { article: Article; headingLevel?: 2 | 3 }) {
  const { lang } = useLang()
  const H = headingLevel === 2 ? 'h2' : 'h3'
  const badge = dateBadge(article.date, lang)
  return (
    <article className="acard">
      <div className="acard__media">
        <Photo slug={article.cover} alt="" className="acard__img" />
        <time className="acard__date" dateTime={article.date} aria-label={fullDate(article.date, lang)}>
          <span className="acard__day">{badge.day}</span>
          <span className="acard__month">{badge.month}</span>
        </time>
      </div>
      <p className="acard__cat">{categoryLabel(article.category, lang)}</p>
      <H className="acard__title">
        <Link to={`/articles/${article.slug}`}>{article.title}</Link>
      </H>
      <p className="acard__excerpt">{article.excerpt}</p>
    </article>
  )
}
