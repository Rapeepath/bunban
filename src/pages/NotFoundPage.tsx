import { Link, useLang } from '../lib/i18n'
import { useTitle } from '../lib/useTitle'

export default function NotFoundPage() {
  const { t } = useLang()
  useTitle(t('ไม่พบหน้าที่ต้องการ', 'Page not found'))

  return (
    <section className="view">
      <div className="container">
        <header className="page-intro">
          <h1 className="view-heading" tabIndex={-1}>
            {t('ไม่พบหน้าที่ต้องการ', 'Page not found')}
          </h1>
          <p className="lead">{t('หน้าที่คุณกำลังมองหาไม่มีอยู่ในเว็บไซต์ตัวอย่างนี้', 'The page you are looking for does not exist in this prototype.')}</p>
        </header>
        <section className="section">
          <div className="actions">
            <Link className="button" to="/home/">
              {t('กลับหน้าแรก', 'Back to home')}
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
