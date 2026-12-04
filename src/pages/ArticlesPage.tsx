import { useSearchParams } from 'react-router'
import { ArticleCard } from '../components/ArticleCard'
import { Photo } from '../components/Photo'
import { useAudience } from '../lib/audience'
import { CATEGORY_LABEL, categoryLabel, visibleArticles } from '../lib/catalog'
import { fullDate } from '../lib/format'
import { Link, useLang } from '../lib/i18n'
import { useTitle } from '../lib/useTitle'
import type { ArticleCategory } from '../lib/types'
import './ArticlesPage.css'

export default function ArticlesPage() {
  const { audience } = useAudience()
  const { lang, t } = useLang()
  const [params, setParams] = useSearchParams()
  const pageTitle = t('บทความและข่าว', 'Articles & news')
  useTitle(pageTitle)

  const all = visibleArticles(audience, lang)
  const cats = (Object.keys(CATEGORY_LABEL) as ArticleCategory[]).filter((c) => all.some((a) => a.category === c))
  const asked = params.get('cat') as ArticleCategory | null
  const cat = asked && cats.includes(asked) ? asked : null
  const list = all.filter((a) => !cat || a.category === cat)
  const [lead, ...rest] = list

  return (
    <>
      {lead && (
        <section className="feature" aria-label={t('บทความเด่น', 'Featured article')}>
          <Photo slug={lead.cover} alt="" className="feature__img" eager />
          <div className="feature__shade" />
          <div className="wrap feature__top">
            <ol className="crumbs">
              <li>
                <Link to="/">{t('หน้าแรก', 'Home')}</Link>
              </li>
              <li aria-current="page">{pageTitle}</li>
            </ol>
          </div>
          <div className="wrap feature__copy">
            <h1 className="sr-only">{pageTitle}</h1>
            <p className="feature__meta">
              <span>{categoryLabel(lead.category, lang)}</span>
              <time dateTime={lead.date}>{fullDate(lead.date, lang)}</time>
            </p>
            <h2 className="feature__title">
              <Link to={`/articles/${lead.slug}`}>{lead.title}</Link>
            </h2>
            <p className="feature__excerpt">{lead.excerpt}</p>
          </div>
        </section>
      )}

      <section className="band band--tight">
        <div className="wrap">
          <div className="chips articles__filter" role="group" aria-label={t('หมวดบทความ', 'Article categories')}>
            <button type="button" className="chip" aria-pressed={!cat} onClick={() => setParams({}, { replace: true })}>
              {t('ทั้งหมด', 'All')}
            </button>
            {cats.map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setParams({ cat: c }, { replace: true })}>
                {categoryLabel(c, lang)}
              </button>
            ))}
          </div>
          {rest.length > 0 ? (
            <ul className="article-grid">
              {rest.map((a) => (
                <li key={a.slug}>
                  <ArticleCard article={a} headingLevel={2} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="articles__empty">
              {t('หมวดนี้มีบทความเดียว คือเรื่องด้านบน ลองดูหมวดอื่นได้', 'This category has just the one article, shown above. Try another category.')}
            </p>
          )}
        </div>
      </section>
    </>
  )
}
