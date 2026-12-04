import { useState } from 'react'
import { Link, useLang } from '../lib/i18n'
import { useTitle } from '../lib/useTitle'

export const SAMPLE_ARTICLES = [
  { slug: 'sample-3', n: 3, variant: '' },
  { slug: 'sample-2', n: 2, variant: 'visual-slot--sage' },
  { slug: 'sample-1', n: 1, variant: 'visual-slot--clay' },
] as const

export default function NewsPage() {
  const { t } = useLang()
  useTitle(t('บทความและข่าว', 'Articles & News'))
  const [status, setStatus] = useState('')

  return (
    <section className="view">
      <div className="container">
        <header className="page-intro">
          <h1 className="view-heading" id="news-title" tabIndex={-1}>
            {t('บทความและข่าว', 'Articles & news')}
          </h1>
          <p className="lead">
            {t(
              'พื้นที่รวมเรื่องราวและข้อมูลข่าวสาร รองรับบทความชุดแรก 3–5 เรื่อง พร้อมหน้าอ่านเนื้อหาเต็ม (G1)',
              'Stories and announcements — structured for the initial 3–5 articles with full article reader pages (G1).',
            )}
          </p>
        </header>

        <section className="section" aria-labelledby="news-list-title">
          <div className="section-head">
            <h2 id="news-list-title">
              {t('บทความ', 'Articles')} <span className="req-tag">G1</span>
            </h2>
            <p>{t('การ์ดตัวอย่างแสดงภาพปก หัวข้อ คำโปรย วันที่ และประเภท สามารถกดเข้าไปดูโครงหน้าอ่านเนื้อหาเต็มได้', 'Sample cards showing cover, headline, excerpt, date, and category — click any card to preview the full article template.')}</p>
          </div>
          <div className="article-grid">
            {SAMPLE_ARTICLES.map((item) => (
              <article key={item.slug} className="article-card">
                <div
                  className={['visual-slot visual-slot--landscape', item.variant].filter(Boolean).join(' ')}
                  role="img"
                  aria-label={t('กราฟิกประกอบบทความตัวอย่าง รอภาพจริง', 'Article cover placeholder')}
                >
                  <span className="visual-caption">{t('ภาพปกบทความตัวอย่าง · รอข้อมูลจริง [G1]', 'Article cover · Pending [G1]')}</span>
                </div>
                <p className="card-meta">{t('หมวดตัวอย่าง · วันที่รอข้อมูลจริง [G1]', 'Sample category · Date pending [G1]')}</p>
                <h2>{t(`หัวข้อบทความตัวอย่าง ${item.n}`, `Sample article title ${item.n}`)}</h2>
                <p>{t('คำโปรยตัวอย่าง รอเนื้อหาที่ตรวจสอบแล้ว', 'Sample excerpt awaiting approved copy.')}</p>
                <Link className="text-link" to={`/news/${item.slug}/`}>
                  {t('อ่านเนื้อหาเต็ม (ตัวอย่าง)', 'Read full sample article')}
                </Link>
              </article>
            ))}
          </div>
          <div className="load-more">
            <button
              className="button button-secondary"
              id="load-more"
              type="button"
              onClick={() =>
                setStatus(
                  t(
                    'ยังไม่มีบทความจริงให้โหลดเพิ่ม ข้อมูลบทความรอการยืนยัน',
                    'No additional approved articles to load yet — awaiting company content.',
                  ),
                )
              }
            >
              {t('โหลดบทความเพิ่ม', 'Load more articles')}
            </button>
          </div>
          <p className="load-status" id="load-status" role="status" aria-live="polite">
            {status}
          </p>
        </section>
      </div>
    </section>
  )
}
