import { useState } from 'react'
import { Link, useLang } from '../lib/i18n'
import { useTitle } from '../lib/useTitle'

type OutletType = 'all' | 'restaurant' | 'hotel' | 'shop'

const SAMPLE_BRANCHES = [
  {
    id: 1,
    type: 'restaurant' as const,
    typeTh: 'ร้านอาหาร',
    typeEn: 'Restaurant',
    nameTh: 'สาขา/ร้านค้าตัวอย่าง 1',
    nameEn: 'Sample Outlet 1',
    provinceTh: 'จังหวัดรอข้อมูลจริง (1)',
    provinceEn: 'Province pending (1)',
  },
  {
    id: 2,
    type: 'hotel' as const,
    typeTh: 'โรงแรม',
    typeEn: 'Hotel',
    nameTh: 'สาขา/ร้านค้าตัวอย่าง 2',
    nameEn: 'Sample Outlet 2',
    provinceTh: 'จังหวัดรอข้อมูลจริง (2)',
    provinceEn: 'Province pending (2)',
  },
  {
    id: 3,
    type: 'shop' as const,
    typeTh: 'ร้านค้า',
    typeEn: 'Retail Shop',
    nameTh: 'สาขา/ร้านค้าตัวอย่าง 3',
    nameEn: 'Sample Outlet 3',
    provinceTh: 'จังหวัดรอข้อมูลจริง (3)',
    provinceEn: 'Province pending (3)',
  },
]

export default function BranchesPage() {
  const { t } = useLang()
  const [filter, setFilter] = useState<OutletType>('all')
  useTitle(t('สาขาและจุดจำหน่าย', 'Branches & Distribution Points'))

  const visible = filter === 'all' ? SAMPLE_BRANCHES : SAMPLE_BRANCHES.filter((b) => b.type === filter)

  const filterChips: { id: OutletType; label: string }[] = [
    { id: 'all', label: t('ทุกประเภท', 'All types') },
    { id: 'restaurant', label: t('ร้านอาหาร', 'Restaurants') },
    { id: 'hotel', label: t('โรงแรม', 'Hotels') },
    { id: 'shop', label: t('ร้านค้า', 'Shops') },
  ]

  return (
    <section className="view map-page">
      <div className="container">
        <header className="page-intro">
          <h1 className="view-heading" id="branches-title" tabIndex={-1}>
            {t('สาขาและจุดจำหน่าย', 'Branches & distribution points')}
          </h1>
          <p className="lead">
            {t(
              'ค้นหาข้อมูลสถานที่ ประเภทร้าน จังหวัด ที่อยู่ และลิงก์แผนที่ Google Maps ตัวอย่างด้านล่างยังรอข้อมูลจริง (E1–E2)',
              'Browse stockists by outlet type, province, address, and Google Maps link — sample entries awaiting real data (E1–E2).',
            )}
          </p>
        </header>

        <section className="section" aria-labelledby="map-title">
          <div className="section-head">
            <h2 id="map-title">
              {t('แผนที่สถานที่', 'Location map')} <span className="req-tag">E2</span>
            </h2>
            <p>{t('กรอบแผนผังตัวอย่าง ไม่แสดงตำแหน่งหรือเส้นทางจริง และจะเชื่อมต่อ Google Maps เมื่อได้รับพิกัดและได้รับอนุญาตคุกกี้', 'Map stand-in — no fake pins; connects to Google Maps once real links and cookie consent are ready.')}</p>
          </div>
          <div className="map-panel" role="img" aria-label={t('แผนผังตัวอย่าง ไม่ใช่ตำแหน่งจริง', 'Sample map stand-in')}>
            <div className="map-lines" aria-hidden="true" />
            <div className="map-route" aria-hidden="true" />
            <span className="map-marker" aria-hidden="true" />
            <span className="visual-caption">{t('พื้นที่แผนที่ · รอพิกัดและลิงก์ Google Maps จริง [E2]', 'Map area · Pending Google Maps links [E2]')}</span>
          </div>
        </section>

        <section className="section section--ruled" aria-labelledby="branch-list-title">
          <div className="section-head">
            <h2 id="branch-list-title">
              {t('รายการสาขาและร้านที่วางจำหน่าย', 'Branches & stockist list')} <span className="req-tag">E1 / E2</span>
            </h2>
            <p>{t('รองรับการกรองตามประเภท (ร้านอาหาร / โรงแรม / ร้านค้า) แสดงจังหวัด ที่อยู่ และปุ่มเปิด Google Maps แยกทุกร้าน', 'Filterable by outlet type (restaurant / hotel / shop) with province, address, and per-store Google Maps link.')}</p>
          </div>

          <div className="chips" role="group" aria-label={t('กรองประเภทร้าน', 'Filter outlet type')} style={{ marginBottom: '24px' }}>
            {filterChips.map((chip) => (
              <button key={chip.id} type="button" className="chip" aria-pressed={filter === chip.id} onClick={() => setFilter(chip.id)}>
                {chip.label}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {visible.map((b) => (
              <article key={b.id} className="branch-card">
                <h3>
                  {t(b.nameTh, b.nameEn)} <span className="sample-label">{t(b.typeTh, b.typeEn)}</span>
                </h3>
                <p>
                  {t('ประเภท [E1]:', 'Type [E1]:')} {t(b.typeTh, b.typeEn)}
                </p>
                <p>
                  {t('จังหวัด [E1]:', 'Province [E1]:')} {t(b.provinceTh, b.provinceEn)}
                </p>
                <p>{t('ที่อยู่ [E1]: ที่อยู่รอข้อมูลจริง', 'Address [E1]: Pending verified address')}</p>
                <button className="button button-secondary" type="button" disabled aria-describedby={`branch-map-pending-${b.id}`}>
                  {t('เปิดแผนที่ Google Maps [E2]', 'Open Google Maps [E2]')}
                </button>
                <p id={`branch-map-pending-${b.id}`} className="map-note">
                  {t('ปุ่มยังปิดไว้จนกว่าจะได้รับลิงก์ Google Maps จริงของร้านนี้', 'Button remains disabled until real Google Maps URL is provided.')}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section--soft">
          <div className="contact-close">
            <div>
              <h2>{t('สอบถามข้อมูลสาขา', 'Branch & stockist inquiries')}</h2>
              <p>{t('ช่องทางติดต่อของสาขาและส่วนกลางรอข้อมูลจริง', 'Branch and head office contact details pending confirmation.')}</p>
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
