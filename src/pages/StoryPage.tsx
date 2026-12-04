import { Link, useLang } from '../lib/i18n'
import { useTitle } from '../lib/useTitle'

export default function StoryPage() {
  const { t } = useLang()
  useTitle(t('เรื่องราวของเรา', 'Our Story'))

  return (
    <section className="view">
      <div className="container">
        <header className="page-intro">
          <h1 className="view-heading" id="story-title" tabIndex={-1}>
            {t('เรื่องราวของเรา', 'Our story')}
          </h1>
          <p className="lead">
            {t(
              'พื้นที่เล่าเรื่องแบรนด์ ที่มา แนวคิด และผู้ก่อตั้ง ข้อความจริงรอการตรวจสอบและอนุมัติ (D2 / D3 / B3)',
              'Brand origin, philosophy, and founders — awaiting approved Thai & English copy and imagery (D2 / D3 / B3).',
            )}
          </p>
        </header>

        <section className="section story-feature" aria-labelledby="story-origin-title">
          <div>
            <h2 id="story-origin-title">
              {t('ที่มาของบ้าน', 'Origin & philosophy')} <span className="req-tag">D2</span>
            </h2>
            <p>
              {t(
                'เรื่องราวแบรนด์ ที่มา แนวคิด ผู้ก่อตั้ง ลำดับเหตุการณ์ และบริบทของชุมชนจะเพิ่มเติมเมื่อบริษัทให้ข้อมูลที่ตรวจสอบได้',
                'Brand background, founding story, philosophy, and community context will be filled in once approved by the company.',
              )}
            </p>
            <span className="sample-label">{t('เนื้อหาตัวอย่าง · รอข้อมูลจริง [D2]', 'Sample content · Pending [D2]')}</span>
          </div>
          <div className="visual-slot visual-slot--landscape visual-slot--sage" role="img" aria-label={t('ภาพประกอบเรื่องราวตัวอย่าง รอภาพและสิทธิ์ใช้งาน', 'Story visual placeholder')}>
            <span className="visual-caption">{t('ภาพประกอบเรื่องราว / บรรยากาศ · รอภาพจริง [B3 / D2]', 'Story / atmosphere photo · Pending [B3 / D2]')}</span>
          </div>
        </section>

        <section className="section section--ruled" aria-labelledby="story-photo-title">
          <div className="section-head">
            <h2 id="story-photo-title">
              {t('ภาพประกอบเรื่อง', 'Story visuals')} <span className="req-tag">B3 / D2</span>
            </h2>
            <p>{t('สื่อจริงความละเอียดสูงแนวนอนจะใช้เมื่อได้รับจากบริษัทและยืนยันสิทธิ์เรียบร้อยแล้ว', 'High-resolution landscape photographs will replace placeholders once received and cleared.')}</p>
          </div>
          <div className="grid-2">
            <div className="visual-slot visual-slot--landscape" role="img" aria-label={t('กราฟิกภาพประกอบตัวอย่าง', 'Sample visual stand-in')}>
              <span className="visual-caption">{t('ภาพตัวอย่าง · รอข้อมูลจริง [D2]', 'Sample visual · Pending [D2]')}</span>
            </div>
            <div className="visual-slot visual-slot--landscape visual-slot--clay" role="img" aria-label={t('กราฟิกภาพประกอบตัวอย่าง', 'Sample visual stand-in')}>
              <span className="visual-caption">{t('ภาพตัวอย่าง · รอข้อมูลจริง [D2]', 'Sample visual · Pending [D2]')}</span>
            </div>
          </div>
        </section>

        <section className="section" id="story-awards" aria-labelledby="story-awards-title">
          <div className="section-head">
            <h2 id="story-awards-title">
              {t('รางวัล', 'Awards & certifications')} <span className="req-tag">D3</span>
            </h2>
            <p>{t('รายชื่อรางวัล ปี หน่วยงานที่มอบ และภาพหรือโลโก้รางวัล รอข้อมูลจริง ไม่มีการระบุรางวัลสมมติ', 'Award titles, years, awarding bodies, and emblem files — awaiting verified documentation.')}</p>
          </div>
          <div className="award-grid">
            {[1, 2, 3].map((n) => (
              <article key={n} className="award-item">
                <div className="award-mark" role="img" aria-label={t('ช่องว่างโลโก้รางวัล รอข้อมูลจริง', 'Award logo placeholder')}>
                  {t('พื้นที่โลโก้', 'Logo slot')}
                </div>
                <div>
                  <h3>{t('ชื่อรางวัลรอข้อมูลจริง', 'Award title pending')}</h3>
                  <p>{t('ผู้มอบและปีรอการยืนยัน [D3]', 'Awarding body & year pending [D3]')}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section--ruled">
          <div className="actions">
            <Link className="button" to="/portfolio/">
              {t('ดู Portfolio', 'View Portfolio')}
            </Link>
            <Link className="text-link" to="/contact/">
              {t('ติดต่อเรา', 'Contact us')}
            </Link>
          </div>
        </section>
      </div>
    </section>
  )
}
