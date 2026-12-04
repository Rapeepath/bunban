import { KhitMotif } from '../components/Khit'
import { Link, useLang } from '../lib/i18n'
import { useTitle } from '../lib/useTitle'

export default function NotFoundPage() {
  const { t } = useLang()
  useTitle(t('ไม่พบหน้านี้', 'Page not found'))
  return (
    <section className="band restricted">
      <div className="wrap restricted__inner">
        <KhitMotif name="zigzag" size={56} color="var(--pink)" />
        <h1>{t('ไม่พบหน้านี้', 'Page not found')}</h1>
        <p className="lede">
          {t(
            'ลิงก์อาจพิมพ์ผิด หรือหน้านี้ถูกย้ายไปแล้ว ลองเริ่มจากหน้าแรกหรือดูผลิตภัณฑ์ทั้งหมด',
            'The link may have a typo, or the page has moved. Try the home page, or see all our products.',
          )}
        </p>
        <div className="btn-row">
          <Link className="btn btn--primary" to="/">
            {t('กลับหน้าแรก', 'Back to the home page')}
          </Link>
          <Link className="btn btn--ghost" to="/products">
            {t('ดูผลิตภัณฑ์', 'See products')}
          </Link>
        </div>
      </div>
    </section>
  )
}
