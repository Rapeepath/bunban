import { Link, useLang } from '../lib/i18n'
import { useTitle } from '../lib/useTitle'

export default function PartnersPage() {
  const { t } = useLang()
  useTitle(t('พาร์ทเนอร์', 'Partners'))

  return (
    <section className="view">
      <div className="container">
        <header className="page-intro">
          <h1 className="view-heading" id="partners-title" tabIndex={-1}>
            {t('พาร์ทเนอร์', 'Partners')}
          </h1>
          <p className="lead">
            {t(
              'ทำความรู้จักกลุ่มพาร์ทเนอร์และร้านค้า รายชื่อ คำบรรยาย โลโก้ ลิงก์ Facebook/IG/อีเมล และเอกสารยินยอมรอการยืนยัน (F1–F3)',
              'Partner directory displaying store name, short description, logo, social/email links once partner consent is confirmed (F1–F3).',
            )}
          </p>
        </header>

        <section className="section" aria-labelledby="partner-groups-title">
          <div className="section-head">
            <h2 id="partner-groups-title">
              {t('กลุ่มพาร์ทเนอร์', 'Partner groups')} <span className="req-tag">F1–F3</span>
            </h2>
            <p>{t('โครงสร้างกลุ่มตัวอย่าง ยังไม่ระบุประเภทธุรกิจหรือรายชื่อจริงจนกว่าจะได้รับการยินยอมจากร้านพาร์ทเนอร์ [F3]', 'Sample partner group structure awaiting confirmed store list and written display consent [F3].')}</p>
          </div>
          <div className="partner-group">
            <h3>{t('กลุ่มพาร์ทเนอร์ตัวอย่าง', 'Sample partner group')}</h3>
            <div className="grid-3">
              {[1, 2, 3].map((n) => (
                <article key={n} className="partner-card">
                  <div className="partner-logo" role="img" aria-label={t('ช่องว่างโลโก้ร้าน รอข้อมูลจริง', 'Partner logo placeholder')}>
                    {t('พื้นที่โลโก้หรือภาพร้าน · รอข้อมูลจริง [F1]', 'Store logo / photo slot · Pending [F1]')}
                  </div>
                  <h3>{t('ชื่อร้านรอข้อมูลจริง', 'Partner store name pending')}</h3>
                  <p>{t('คำบรรยายสั้น และช่องทาง Facebook / Instagram / อีเมลของร้านรอการยืนยัน [F1/F2]', 'Short description and Facebook / Instagram / email links awaiting confirmation [F1/F2].')}</p>
                  <button className="button button-secondary" type="button" disabled aria-describedby={`partner-pending-${n}`}>
                    {t('ไปช่องทางร้าน', 'Visit partner channel')}
                  </button>
                  <p id={`partner-pending-${n}`} className="map-note">
                    {t('ปุ่มยังปิดไว้จนกว่าจะมี URL จริงและยืนยันการยินยอม [F2/F3]', 'Button disabled until real URL and partner consent are received [F2/F3].')}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--soft">
          <div className="partner-cta">
            <div>
              <h2>{t('สนใจร่วมเป็นพาร์ทเนอร์', 'Interested in becoming a partner?')}</h2>
              <p>{t('สอบถามผ่านช่องทางติดต่อเดียวของเดโม', 'Reach out via our unified contact form.')}</p>
            </div>
            <Link className="button" to="/contact/">
              {t('ร่วมเป็นพาร์ทเนอร์', 'Apply as partner')}
            </Link>
          </div>
        </section>
      </div>
    </section>
  )
}
