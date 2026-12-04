import { CATEGORIES, useConsent } from '../lib/consent'
import { Link, useLang } from '../lib/i18n'
import { useTitle } from '../lib/useTitle'

export default function PrivacyPage() {
  const { openSettings } = useConsent()
  const { t, pick } = useLang()
  useTitle(t('นโยบายความเป็นส่วนตัวและคุกกี้', 'Privacy & Cookie Policy'))

  return (
    <section className="view">
      <div className="container">
        <header className="page-intro">
          <h1 className="view-heading" id="privacy-title" tabIndex={-1}>
            {t('นโยบายความเป็นส่วนตัวและคุกกี้', 'Privacy & cookie policy')}
          </h1>
          <p className="lead">
            {t(
              'โครงหน้าสำหรับวางข้อความนโยบายความเป็นส่วนตัวและนโยบายคุกกี้ฉบับที่บริษัทรับรอง (ทีมเว็บไม่เขียนข้อความกฎหมายแทน) [I2 / I3]',
              'Dedicated template for the company-approved privacy policy and cookie policy (legal wording to be provided by the company) [I2 / I3].',
            )}
          </p>
        </header>

        <section className="section">
          <div className="policy-grid">
            <article className="policy-block">
              <h2>
                {t('1. นโยบายความเป็นส่วนตัว (PDPA)', '1. Privacy Policy (PDPA)')} <span className="req-tag">I3</span>
              </h2>
              <p>
                {t(
                  'พื้นที่วางข้อความนโยบายคุ้มครองข้อมูลส่วนบุคคลฉบับเต็มที่บริษัทอนุมัติ (วัตถุประสงค์การเก็บข้อมูลจากแบบฟอร์มติดต่อ สิทธิเจ้าของข้อมูล และช่องทางติดต่อผู้ควบคุมข้อมูล)',
                  'Reserved for the full company-approved PDPA privacy notice covering contact form collection, data subject rights, and controller contact details.',
                )}
              </p>
            </article>

            <article className="policy-block">
              <h2>
                {t('2. ผู้รับผิดชอบข้อมูลและระยะเวลาจัดเก็บ', '2. Data Controller & Retention Period')} <span className="req-tag">I2</span>
              </h2>
              <p>
                {t(
                  'ผู้ที่เข้าถึงข้อมูลผู้ติดต่อฝั่งบริษัท: รอระบุชื่อ/ตำแหน่งผู้รับผิดชอบ [I2]',
                  'Authorized company personnel accessing contact submissions: Pending [I2].',
                )}
              </p>
              <p>
                {t(
                  'ระยะเวลาจัดเก็บข้อมูลจากแบบฟอร์มติดต่อ: รอระบุจำนวนวันหรือเดือนที่บริษัทกำหนด [I2]',
                  'Contact form data retention duration: Pending company-defined days/months [I2].',
                )}
              </p>
            </article>

            <article className="policy-block" id="cookies">
              <h2>
                {t('3. นโยบายคุกกี้และการตั้งค่า', '3. Cookie Policy & Preferences')} <span className="req-tag">I3</span>
              </h2>
              <p>
                {t(
                  'ข้อความนโยบายคุกกี้ฉบับจริงรอการรับรองจากบริษัท ด้านล่างคือหมวดคุกกี้ที่ระบบเตรียมรองรับไว้แล้ว:',
                  'Final cookie policy copy pending company approval. Below are the consent categories already wired into the site:',
                )}
              </p>
              <ul>
                {CATEGORIES.map((c) => (
                  <li key={c.id} style={{ marginBottom: '8px', color: 'var(--ink-2)' }}>
                    <strong style={{ color: 'var(--indigo)' }}>{pick(c.name)}:</strong> {pick(c.text)}
                  </li>
                ))}
              </ul>
              <div className="actions" style={{ marginTop: '16px' }}>
                <button type="button" className="button" onClick={openSettings}>
                  {t('เปิดหน้าต่างตั้งค่าคุกกี้', 'Open cookie settings')}
                </button>
                <Link className="text-link" to="/contact/">
                  {t('ติดต่อเรา', 'Contact us')}
                </Link>
              </div>
            </article>
          </div>
        </section>
      </div>
    </section>
  )
}
