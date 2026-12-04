import { useParams } from 'react-router'
import { Link, useLang } from '../lib/i18n'
import { useTitle } from '../lib/useTitle'
import { SAMPLE_ARTICLES } from './NewsPage'

export default function ArticleDetailPage() {
  const { slug } = useParams()
  const { t } = useLang()
  const item = SAMPLE_ARTICLES.find((a) => a.slug === slug) ?? SAMPLE_ARTICLES[0]
  const title = t(`หัวข้อบทความตัวอย่าง ${item.n}`, `Sample article title ${item.n}`)
  useTitle(title)

  return (
    <section className="view">
      <div className="container">
        <header className="page-intro">
          <ol className="crumbs">
            <li>
              <Link to="/home/">{t('หน้าแรก', 'Home')}</Link>
            </li>
            <li>
              <Link to="/news/">{t('บทความและข่าว', 'Articles & news')}</Link>
            </li>
            <li aria-current="page">{title}</li>
          </ol>
          <p className="card-meta" style={{ marginBottom: '12px' }}>
            {t('ประเภทบทความตัวอย่าง · วันที่เผยแพร่รอข้อมูลจริง [G1]', 'Sample category · Publication date pending [G1]')}
          </p>
          <h1 className="view-heading" id="article-detail-title" tabIndex={-1}>
            {title}
          </h1>
          <p className="lead">
            {t(
              'โครงหน้าอ่านเนื้อหาบทความเต็มสำหรับชุดบทความแรก 3–5 เรื่อง (หัวข้อ / เนื้อหา / ภาพปก / วันที่ / ประเภท) [G1]',
              'Full article reader template for the initial 3–5 articles (headline / body / cover / date / category) [G1].',
            )}
          </p>
        </header>

        <section className="section">
          <div
            className={['visual-slot visual-slot--landscape', item.variant].filter(Boolean).join(' ')}
            role="img"
            aria-label={t('ภาพปกบทความตัวอย่าง รอภาพจริง', 'Article cover placeholder')}
            style={{ marginBottom: '32px' }}
          >
            <span className="visual-caption">{t('ภาพปกบทความ · รอภาพจริง [G1]', 'Article cover image · Pending [G1]')}</span>
          </div>

          <div className="article-body">
            <p>
              {t(
                'ย่อหน้าเกริ่นนำ (ตัวอย่าง): พื้นที่วางเนื้อหาส่วนเปิดเรื่องของบทความจริงที่จะได้รับจากบริษัท เพื่อให้ผู้อ่านเข้าใจประเด็นหลักทันที [G1]',
                'Intro paragraph (sample): Reserved for the opening paragraph of the approved article [G1].',
              )}
            </p>
            <h2>{t('หัวข้อย่อยตัวอย่าง (รอเนื้อหาจริง)', 'Sample subheading (awaiting copy)')}</h2>
            <p>
              {t(
                'ย่อหน้าเนื้อหาหลัก (ตัวอย่าง): สามารถใส่ข้อความเล่าเรื่องหลายย่อหน้า รายการจุดเด่น หรือภาพประกอบเพิ่มเติมได้เมื่อบริษัทส่งต้นฉบับไทยและคำแปลอังกฤษ [G1 / J1]',
                'Main body paragraphs (sample): Supports multiple paragraphs, bullet points, and inline visuals once Thai copy and English translation arrive [G1 / J1].',
              )}
            </p>
            <div className="actions" style={{ marginTop: '16px' }}>
              <Link className="button button-secondary" to="/news/">
                {t('กลับหน้ารวมบทความ', 'Back to all articles')}
              </Link>
              <Link className="text-link" to="/contact/">
                {t('ติดต่อสอบถาม', 'Contact us')}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </section>
  )
}
