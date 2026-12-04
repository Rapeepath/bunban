import { Link, useLang } from '../lib/i18n'
import { useTitle } from '../lib/useTitle'

export default function CateringPage() {
  const { t } = useLang()
  useTitle(t('จัดเลี้ยง', 'Catering'))

  return (
    <section className="view">
      <div className="container">
        <header className="page-intro">
          <h1 className="view-heading" id="catering-title" tabIndex={-1}>
            {t('จัดเลี้ยง', 'Catering')}
          </h1>
          <p className="lead">
            {t(
              'ข้อมูลบริการ รูปแบบงานที่รับ พื้นที่ให้บริการ เงื่อนไข และภาพงานที่เคยทำรอรายละเอียดที่บริษัทตรวจสอบแล้ว (H1–H2)',
              'Catering formats, service areas, booking conditions, and past event photos — awaiting approved company details (H1–H2).',
            )}
          </p>
        </header>

        <section className="section" aria-labelledby="catering-types-title">
          <div className="section-head">
            <h2 id="catering-types-title">
              {t('ประเภทงาน สถานที่ และเงื่อนไข', 'Event types, locations & conditions')} <span className="req-tag">H1</span>
            </h2>
            <p>{t('ตัวอย่างตำแหน่งข้อมูลครบทั้ง 3 หัวข้อตามข้อ H1 ไม่มีจำนวนหรือเงื่อนไขสมมติ', 'Three placeholder slots matching H1 — no invented package minimums or terms.')}</p>
          </div>
          <div className="catering-types catering-types--3">
            <article className="catering-type">
              <h3>{t('ประเภทงานที่รับ', 'Event formats')}</h3>
              <p>{t('รูปแบบงานที่รองรับรอข้อมูลจริง [H1]', 'Supported event formats awaiting real data [H1].')}</p>
            </article>
            <article className="catering-type">
              <h3>{t('สถานที่ให้บริการ', 'Service area')}</h3>
              <p>{t('พื้นที่ให้บริการและจังหวัดที่รับจัดเลี้ยงรอข้อมูลจริง [H1]', 'Coverage provinces and venue guidelines pending [H1].')}</p>
            </article>
            <article className="catering-type">
              <h3>{t('เงื่อนไขการให้บริการ', 'Service conditions')}</h3>
              <p>{t('เงื่อนไข จำนวนขั้นต่ำ หรือระยะเวลาจองล่วงหน้ารอข้อมูลจริง [H1]', 'Booking lead time, minimum requirements, and terms pending [H1].')}</p>
            </article>
          </div>
        </section>

        <section className="section section--ruled" aria-labelledby="catering-steps-title">
          <div className="section-head">
            <h2 id="catering-steps-title">{t('ขั้นตอนสอบถาม', 'Inquiry steps')}</h2>
            <p>{t('โครงร่าง 3 ขั้นเพื่อไปยังแบบฟอร์มติดต่อเดียว', 'Simple 3-step flow into our shared contact form.')}</p>
          </div>
          <ol className="step-list">
            <li className="step-item">
              <h3>{t('บอกความต้องการ', 'Share event details')}</h3>
              <p>{t('แจ้งประเภทงานและสถานที่ที่สนใจ', 'Let us know your event type and preferred location.')}</p>
            </li>
            <li className="step-item">
              <h3>{t('ส่งคำถาม', 'Send inquiry')}</h3>
              <p>{t('ใช้แบบฟอร์มติดต่อร่วม ไม่แยกฟอร์มจัดเลี้ยง', 'Use the unified contact form — no separate form required.')}</p>
            </li>
            <li className="step-item">
              <h3>{t('รอติดตามกลับ', 'Follow-up')}</h3>
              <p>{t('ผู้รับเรื่องและระยะเวลาตอบกลับรอข้อมูลจริง', 'Dedicated coordinator and response SLA pending company confirmation.')}</p>
            </li>
          </ol>
        </section>

        <section className="section" aria-labelledby="catering-gallery-title">
          <div className="section-head">
            <h2 id="catering-gallery-title">
              {t('ภาพงาน', 'Event gallery')} <span className="req-tag">H2</span>
            </h2>
            <p>{t('พื้นที่ภาพงานจัดเลี้ยงที่เคยทำ (ถ้ามี) รอภาพจริงและสิทธิ์ใช้งาน', 'Slots for past catering event photography (if available) awaiting clearance.')}</p>
          </div>
          <div className="grid-2">
            <div className="visual-slot visual-slot--landscape visual-slot--clay" role="img" aria-label={t('ภาพจัดเลี้ยงตัวอย่าง รอข้อมูลจริง', 'Catering photo placeholder')}>
              <span className="visual-caption">{t('ภาพงานตัวอย่าง · รอข้อมูลจริง [H2]', 'Sample event photo · Pending [H2]')}</span>
            </div>
            <div className="visual-slot visual-slot--landscape visual-slot--sage" role="img" aria-label={t('ภาพจัดเลี้ยงตัวอย่าง รอข้อมูลจริง', 'Catering photo placeholder')}>
              <span className="visual-caption">{t('ภาพงานตัวอย่าง · รอข้อมูลจริง [H2]', 'Sample event photo · Pending [H2]')}</span>
            </div>
          </div>
        </section>

        <section className="section section--ruled">
          <div className="contact-close">
            <div>
              <h2>{t('สอบถามการจัดเลี้ยง', 'Request catering information')}</h2>
              <p>{t('แจ้งความต้องการผ่านแบบฟอร์มติดต่อหน้าเดียว', 'Send your event inquiry through our contact form.')}</p>
            </div>
            <Link className="button button-on-dark" to="/contact/">
              {t('ไปแบบฟอร์มติดต่อ', 'Go to contact form')}
            </Link>
          </div>
        </section>
      </div>
    </section>
  )
}
