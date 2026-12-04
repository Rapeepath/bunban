import { useParams } from 'react-router'
import { ArticleCard } from '../components/ArticleCard'
import { OutLink } from '../components/OutLink'
import { Photo } from '../components/Photo'
import { Restricted } from '../components/Restricted'
import { Share } from '../components/Share'
import { Warning } from '../components/Warning'
import { useAudience } from '../lib/audience'
import { articleBySlug, categoryLabel, visibleArticles } from '../lib/catalog'
import { fullDate } from '../lib/format'
import { Link, useLang } from '../lib/i18n'
import { photo } from '../lib/photos'
import type { ArticleBlock } from '../lib/types'
import { useTitle } from '../lib/useTitle'
import NotFoundPage from './NotFoundPage'
import './ArticlesPage.css'

function Block({ b }: { b: ArticleBlock }) {
  switch (b.type) {
    case 'p':
      return <p>{b.text}</p>
    case 'h2':
      return <h2>{b.text}</h2>
    case 'quote':
      return <blockquote>{b.text}</blockquote>
    case 'list':
      return (
        <ul>
          {b.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      )
    case 'photo':
      return (
        <figure>
          <Photo slug={b.photo} />
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      )
  }
}

export default function ArticlePage() {
  const { slug = '' } = useParams()
  const { audience, isAdult } = useAudience()
  const { lang, t } = useLang()
  const a = articleBySlug(slug, lang)
  useTitle(
    a && (!a.adultOnly || isAdult)
      ? a.title
      : a
        ? t('สำหรับผู้มีอายุ 20 ปีขึ้นไป', 'For people aged 20 and over')
        : t('ไม่พบหน้านี้', 'Page not found'),
  )

  if (!a) return <NotFoundPage />
  if (a.adultOnly && !isAdult) return <Restricted />

  const related = visibleArticles(audience, lang)
    .filter((x) => x.slug !== a.slug)
    .slice(0, 3)
  const credits = [a.cover, ...a.body.flatMap((b) => (b.type === 'photo' ? [b.photo] : []))]
    .map((s) => photo(s, lang))
    .filter((c) => c !== undefined)
  const category = categoryLabel(a.category, lang)

  return (
    <article>
      <div className="article-hero">
        <Photo slug={a.cover} className="article-hero__img" eager />
      </div>
      <div className="wrap">
        <header className="article-head">
          <ol className="crumbs">
            <li>
              <Link to="/">{t('หน้าแรก', 'Home')}</Link>
            </li>
            <li>
              <Link to="/articles">{t('บทความและข่าว', 'Articles & news')}</Link>
            </li>
            <li>
              <Link to={`/articles?cat=${a.category}`}>{category}</Link>
            </li>
          </ol>
          <h1>{a.title}</h1>
          <p className="article-meta">
            <span className="article-meta__cat">{category}</span>
            <time dateTime={a.date}>{fullDate(a.date, lang)}</time>
            <span>{t(`อ่าน ${a.readMinutes} นาที`, `${a.readMinutes} min read`)}</span>
          </p>
          {a.adultOnly && <Warning index={a.title.length} />}
        </header>
        <div className="article-body">
          <div className="prose">
            <p className="lede">{a.excerpt}</p>
            {a.body.map((b, i) => (
              <Block key={i} b={b} />
            ))}
          </div>
          <footer className="article-foot">
            {!a.adultOnly && <Share title={a.title} path={`/articles/${a.slug}`} />}
            {credits.length > 0 && (
              <p className="article-credit">
                {t('ภาพ:', 'Photos:')}{' '}
                {credits.map((c, i) => (
                  <span key={c.slug}>
                    {i > 0 && ', '}
                    <OutLink href={c.source}>{c.title}</OutLink> {t('โดย', 'by')} {c.author} ({c.license})
                  </span>
                ))}
              </p>
            )}
          </footer>
        </div>
      </div>
      {related.length > 0 && (
        <section className="band band--rice" aria-labelledby="more">
          <div className="wrap">
            <h2 id="more" className="related__title">
              {t('อ่านต่อ', 'Read on')}
            </h2>
            <ul className="article-grid">
              {related.map((r) => (
                <li key={r.slug}>
                  <ArticleCard article={r} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  )
}
