import { Link, useLang } from '../lib/i18n'
import { useTitle } from '../lib/useTitle'

const WORKS = [{ variant: '' }, { variant: 'visual-slot--sage' }, { variant: 'visual-slot--clay' }] as const

export default function PortfolioPage() {
  const { t } = useLang()
  useTitle('Portfolio')

  return (
    <section className="view">
      <div className="container">
        <header className="page-intro">
          <h1 className="view-heading" id="portfolio-title" tabIndex={-1}>
            Portfolio
          </h1>
          <p className="lead">
            {t(
              'พื้นที่รวมผลงาน กิจกรรม และสื่อที่บริษัทเลือกให้แสดง พร้อมวันที่ คำบรรยาย และภาพประกอบ (D4)',
              'Showcase of past projects, events, dates, descriptions, and approved media (D4).',
            )}
          </p>
        </header>

        <section className="section" aria-labelledby="portfolio-list-title">
          <div className="section-head">
            <h2 id="portfolio-list-title">
              {t('ผลงานและกิจกรรม', 'Works & activities')} <span className="req-tag">D4</span>
            </h2>
            <p>{t('ชื่อผลงานหรือกิจกรรม วันที่ คำบรรยาย และภาพ รอข้อมูลจริงและสิทธิ์เผยแพร่', 'Project/event title, date, description, and photos — awaiting company assets and publishing clearance.')}</p>
          </div>
          <div className="portfolio-grid">
            {WORKS.map((item, i) => (
              <article key={i} className="portfolio-item">
                <div
                  className={['visual-slot visual-slot--landscape', item.variant].filter(Boolean).join(' ')}
                  role="img"
                  aria-label={t('กราฟิกผลงานตัวอย่าง รอข้อมูลจริง', 'Portfolio placeholder')}
                >
                  <span className="visual-caption">{t('ภาพผลงานตัวอย่าง · รอข้อมูลจริง [D4]', 'Sample portfolio photo · Pending [D4]')}</span>
                </div>
                <p className="card-meta" style={{ marginTop: '12px' }}>
                  {t('วันที่จัดงาน/เผยแพร่รอข้อมูลจริง [D4]', 'Event / publication date pending [D4]')}
                </p>
                <h2>{t(`ชื่อผลงานรอข้อมูลจริง ${i + 1}`, `Sample project title ${i + 1}`)}</h2>
                <p>{t('คำอธิบายสั้น ๆ จะเพิ่มหลังตรวจสอบ', 'Short project description will be added after review.')}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section--ruled">
          <div className="contact-close">
            <div>
              <h2>{t('สอบถามเกี่ยวกับผลงาน', 'Inquire about past work')}</h2>
              <p>{t('รายละเอียดช่องทางติดต่อจริงรอข้อมูลยืนยัน', 'Verified contact channels awaiting confirmation.')}</p>
            </div>
            <Link className="button button-on-dark" to="/contact/">
              {t('ติดต่อเรา', 'Contact us')}
            </Link>
          </div>
        </section>
      </div>
    </section>
  )
}
