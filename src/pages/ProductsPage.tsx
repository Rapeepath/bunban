import { useState } from 'react'
import { Warning } from '../components/Warning'
import { useAudience } from '../lib/audience'
import { Link, useLang } from '../lib/i18n'
import { useTitle } from '../lib/useTitle'

type GroupId = 'all' | 'sato-alc' | 'sato-free' | 'brew-kit' | 'culture'

interface SampleProductRow {
  id: string
  group: Exclude<GroupId, 'all'>
  alcohol: boolean
  nameTh: string
  nameEn: string
  groupTh: string
  groupEn: string
  volumeTh: string
  volumeEn: string
  abvTh: string
  abvEn: string
  descTh: string
  descEn: string
  badgeClass: string
}

const SAMPLE_ITEMS: SampleProductRow[] = [
  {
    id: 'p-alc-1',
    group: 'sato-alc',
    alcohol: true,
    nameTh: 'สินค้าตัวอย่าง 1 (สาโทมีแอลกอฮอล์)',
    nameEn: 'Sample Product 1 (Alcoholic Sato)',
    groupTh: 'สาโทมีแอลกอฮอล์',
    groupEn: 'Alcoholic Sato',
    volumeTh: 'รอขนาดบรรจุตามฉลากจริง (มล.)',
    volumeEn: 'Pending label volume (ml)',
    abvTh: 'รอระบุ % แอลกอฮอล์ตามฉลาก',
    abvEn: 'Pending label ABV (%)',
    descTh: 'คำบรรยายสั้น (ไทย/อังกฤษ) รอข้อมูลจากชีต “รายการสินค้า” [C1/C3]',
    descEn: 'Short description (TH/EN) awaiting “Product List” sheet [C1/C3].',
    badgeClass: 'product-cat-badge product-cat-badge--sato',
  },
  {
    id: 'p-alc-2',
    group: 'sato-alc',
    alcohol: true,
    nameTh: 'สินค้าตัวอย่าง 2 (สาโทมีแอลกอฮอล์)',
    nameEn: 'Sample Product 2 (Alcoholic Sato)',
    groupTh: 'สาโทมีแอลกอฮอล์',
    groupEn: 'Alcoholic Sato',
    volumeTh: 'รอขนาดบรรจุตามฉลากจริง (มล.)',
    volumeEn: 'Pending label volume (ml)',
    abvTh: 'รอระบุ % แอลกอฮอล์ตามฉลาก',
    abvEn: 'Pending label ABV (%)',
    descTh: 'คำบรรยายสั้น (ไทย/อังกฤษ) รอข้อมูลจากชีต “รายการสินค้า” [C1/C3]',
    descEn: 'Short description (TH/EN) awaiting “Product List” sheet [C1/C3].',
    badgeClass: 'product-cat-badge product-cat-badge--sato',
  },
  {
    id: 'p-free-1',
    group: 'sato-free',
    alcohol: false,
    nameTh: 'สินค้าตัวอย่าง 3 (สาโทไม่มีแอลกอฮอล์)',
    nameEn: 'Sample Product 3 (Non-Alcoholic Sato)',
    groupTh: 'สาโทไม่มีแอลกอฮอล์',
    groupEn: 'Non-Alcoholic Sato',
    volumeTh: 'รอขนาดบรรจุตามฉลากจริง (มล.)',
    volumeEn: 'Pending label volume (ml)',
    abvTh: '0% (ไม่มีแอลกอฮอล์)',
    abvEn: '0% (Alcohol-free)',
    descTh: 'คำบรรยายสั้น (ไทย/อังกฤษ) รอข้อมูลจากชีต “รายการสินค้า” [C1/C3]',
    descEn: 'Short description (TH/EN) awaiting “Product List” sheet [C1/C3].',
    badgeClass: 'product-cat-badge product-cat-badge--soft',
  },
  {
    id: 'p-kit-1',
    group: 'brew-kit',
    alcohol: false,
    nameTh: 'สินค้าตัวอย่าง 4 (ชุดหมักสาโท)',
    nameEn: 'Sample Product 4 (Sato Brewing Kit)',
    groupTh: 'ชุดหมักสาโท',
    groupEn: 'Sato Brewing Kits',
    volumeTh: 'รอขนาดบรรจุ / จำนวนชิ้นในชุด',
    volumeEn: 'Pending kit size / contents',
    abvTh: 'ไม่มีแอลกอฮอล์ในชุดสินค้า',
    abvEn: 'Non-alcoholic kit',
    descTh: 'คำบรรยายสั้น (ไทย/อังกฤษ) รอข้อมูลจากชีต “รายการสินค้า” [C1/C3]',
    descEn: 'Short description (TH/EN) awaiting “Product List” sheet [C1/C3].',
    badgeClass: 'product-cat-badge product-cat-badge--merch',
  },
  {
    id: 'p-cult-1',
    group: 'culture',
    alcohol: false,
    nameTh: 'สินค้าตัวอย่าง 5 (สินค้าวัฒนธรรมอีสาน)',
    nameEn: 'Sample Product 5 (Isan Cultural Goods)',
    groupTh: 'สินค้าวัฒนธรรมอีสาน',
    groupEn: 'Isan Cultural Goods',
    volumeTh: 'รอขนาด / สเปกสินค้าจริง',
    volumeEn: 'Pending dimensions / specs',
    abvTh: 'สินค้าทั่วไป (ไม่มีแอลกอฮอล์)',
    abvEn: 'Cultural merchandise',
    descTh: 'คำบรรยายสั้น (ไทย/อังกฤษ) รอข้อมูลจากชีต “รายการสินค้า” [C1/C3]',
    descEn: 'Short description (TH/EN) awaiting “Product List” sheet [C1/C3].',
    badgeClass: 'product-cat-badge product-cat-badge--merch',
  },
]

export default function ProductsPage() {
  const { isAdult } = useAudience()
  const { t } = useLang()
  const [group, setGroup] = useState<GroupId>('all')
  useTitle(t('ผลิตภัณฑ์', 'Products'))

  const allowedItems = SAMPLE_ITEMS.filter((item) => isAdult || !item.alcohol)
  const activeGroup: GroupId = !isAdult && group === 'sato-alc' ? 'all' : group
  const visibleItems = activeGroup === 'all' ? allowedItems : allowedItems.filter((item) => item.group === activeGroup)

  const filterChips: { id: GroupId; label: string }[] = [
    { id: 'all', label: t('ทุกหมวด', 'All categories') },
    ...(isAdult ? [{ id: 'sato-alc' as const, label: t('สาโทมีแอลกอฮอล์', 'Alcoholic Sato') }] : []),
    { id: 'sato-free', label: t('สาโทไม่มีแอลกอฮอล์', 'Non-Alcoholic Sato') },
    { id: 'brew-kit', label: t('ชุดหมักสาโท', 'Sato Brewing Kits') },
    { id: 'culture', label: t('สินค้าวัฒนธรรมอีสาน', 'Isan Cultural Goods') },
  ]

  return (
    <section className="view">
      <div className="container">
        <header className="page-intro">
          <h1 className="view-heading" id="products-title" tabIndex={-1}>
            {t('ผลิตภัณฑ์ตามหมวด', 'Products by category')}
          </h1>
          <p className="lead">
            {t(
              'ข้อมูลสินค้าและภาพจริงยังรอการยืนยันจากบริษัท ทุกภาพและข้อความในหน้านี้เป็นตัวอย่างตามตารางขอข้อมูล (C1–C5) และไม่แสดงราคาสินค้า',
              'Sample product showcase structured directly from the client request sheet (C1–C5). No prices or online checkout shown.',
            )}
          </p>
        </header>

        <div className="product-toolbar">
          <p className="age-status" role="status" aria-live="polite">
            {isAdult
              ? t('แสดงครบทั้งสี่หมวดสำหรับอายุ 20 ปีขึ้นไป', 'Showing all four categories for visitors aged 20+')
              : t('แสดงเฉพาะหมวดไม่มีแอลกอฮอล์ ชุดหมัก และสินค้าวัฒนธรรม', 'Showing non-alcoholic, brewing kit, and cultural categories only')}
          </p>
          <div className="chips" role="group" aria-label={t('กรองตามกลุ่มสินค้า [C2]', 'Filter by product group [C2]')}>
            {filterChips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                className="chip"
                aria-pressed={activeGroup === chip.id}
                onClick={() => setGroup(chip.id)}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Overview (matching reference site) */}
        <section className="section" aria-labelledby="cat-overview-title">
          <div className="section-head">
            <h2 id="cat-overview-title">
              {t('ภาพรวมหมวดผลิตภัณฑ์', 'Category overview')} <span className="req-tag">C2</span>
            </h2>
            <p>{t('โครงสร้าง 4 กลุ่มสินค้าตามข้อ C2 ในเอกสารขอข้อมูล (ไม่แสดงราคาและไม่ขายออนไลน์ [K1])', '4 product groups matching item C2 (no prices or e-commerce [K1]).')}</p>
          </div>
          <div className="product-grid">
            {isAdult && (
              <article className="product-card">
                <div className="product-visual" role="img" aria-label={t('กราฟิกตัวอย่าง ไม่ใช่ภาพสินค้าจริง', 'Sample visual stand-in')}>
                  <span className="visual-caption">
                    {t(
                      <>
                        ภาพตัวอย่าง
                        <br />
                        ไม่ใช่สินค้าจริง
                      </>,
                      <>
                        Sample visual
                        <br />
                        Not final product
                      </>,
                    )}
                  </span>
                </div>
                <div className="product-content">
                  <h2>{t('สาโทมีแอลกอฮอล์', 'Alcoholic Sato')}</h2>
                  <p>{t('ข้อมูลตัวอย่าง: พื้นที่แสดงข้อมูลผลิตภัณฑ์ที่ผ่านการยืนยันจากบริษัท', 'Sample: area for company-approved alcoholic sato products.')}</p>
                  <Link className="button button-secondary" to="/contact/">
                    {t('ติดต่อสอบถาม', 'Inquire')}
                  </Link>
                </div>
              </article>
            )}

            <article className="product-card">
              <div className="product-visual" role="img" aria-label={t('กราฟิกตัวอย่าง ไม่ใช่ภาพสินค้าจริง', 'Sample visual stand-in')}>
                <span className="visual-caption">
                  {t(
                    <>
                      ภาพตัวอย่าง
                      <br />
                      ไม่ใช่สินค้าจริง
                    </>,
                    <>
                      Sample visual
                      <br />
                      Not final product
                    </>,
                  )}
                </span>
              </div>
              <div className="product-content">
                <h2>{t('สาโทไม่มีแอลกอฮอล์', 'Non-Alcoholic Sato')}</h2>
                <p>{t('ข้อมูลตัวอย่าง: พื้นที่แสดงชื่อและรายละเอียดที่บริษัทส่งมาให้ตรวจสอบ', 'Sample: area for non-alcoholic sato details awaiting company review.')}</p>
                <Link className="button button-secondary" to="/contact/">
                  {t('ติดต่อสอบถาม', 'Inquire')}
                </Link>
              </div>
            </article>

            <article className="product-card">
              <div className="product-visual" role="img" aria-label={t('กราฟิกตัวอย่าง ไม่ใช่ภาพสินค้าจริง', 'Sample visual stand-in')}>
                <span className="visual-caption">
                  {t(
                    <>
                      ภาพตัวอย่าง
                      <br />
                      ไม่ใช่สินค้าจริง
                    </>,
                    <>
                      Sample visual
                      <br />
                      Not final product
                    </>,
                  )}
                </span>
              </div>
              <div className="product-content">
                <h2>{t('ชุดหมักสาโท', 'Sato Brewing Kits')}</h2>
                <p>{t('ข้อมูลตัวอย่าง: พื้นที่สำหรับชุดหมักสาโทและอุปกรณ์ รอรายการจริงจากบริษัท', 'Sample: area for sato brewing kits awaiting approved product sheet.')}</p>
                <Link className="button button-secondary" to="/contact/">
                  {t('ติดต่อสอบถาม', 'Inquire')}
                </Link>
              </div>
            </article>

            <article className="product-card">
              <div className="product-visual" role="img" aria-label={t('กราฟิกตัวอย่าง ไม่ใช่ภาพสินค้าจริง', 'Sample visual stand-in')}>
                <span className="visual-caption">
                  {t(
                    <>
                      ภาพตัวอย่าง
                      <br />
                      ไม่ใช่สินค้าจริง
                    </>,
                    <>
                      Sample visual
                      <br />
                      Not final product
                    </>,
                  )}
                </span>
              </div>
              <div className="product-content">
                <h2>{t('สินค้าวัฒนธรรมอีสาน', 'Isan Cultural Goods')}</h2>
                <p>{t('ข้อมูลตัวอย่าง: พื้นที่สำหรับสินค้าวัฒนธรรมอีสาน รอรายการจริงจากบริษัท', 'Sample: area for Isan cultural goods awaiting approved product list.')}</p>
                <Link className="button button-secondary" to="/contact/">
                  {t('ติดต่อสอบถาม', 'Inquire')}
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* Individual Product Lineup Slots (C1, C3, C4, C5) */}
        <section className="section section--ruled" aria-labelledby="item-list-title">
          <div className="section-head">
            <h2 id="item-list-title">
              {t('โครงรายการสินค้าทีละตัว', 'Individual product list slots')} <span className="req-tag">C1 / C3 / C4 / C5</span>
            </h2>
            <p>
              {t(
                'จำลองการแสดงผลจากชีต “รายการสินค้า” (1 แถว = 1 สินค้า) แสดงชื่อไทย–อังกฤษ หมวด ขนาดบรรจุ ปริมาณแอลกอฮอล์ (%) คำบรรยาย และภาพสินค้าพื้นหลังเดียวกันทั้งชุด โดยไม่แสดงราคา',
                'Preview of rows from the “Product List” sheet (1 row = 1 SKU): TH/EN name, category, volume, ABV (%), description, and uniform photo slot — no prices.',
              )}
            </p>
          </div>

          {isAdult && (activeGroup === 'all' || activeGroup === 'sato-alc') && (
            <div style={{ marginBottom: '24px' }}>
              <Warning index={0} compact />
            </div>
          )}

          <div className="product-grid" style={{ paddingBlock: 0 }}>
            {visibleItems.map((item) => (
              <article key={item.id} className="product-card">
                <div className="product-visual" role="img" aria-label={t('พื้นที่ภาพสินค้า พื้นหลังเดียวกันทั้งชุด รอภาพจริง', 'Product photo slot awaiting image')}>
                  <span className="visual-caption">
                    {t(
                      <>
                        ภาพสินค้า [C5]
                        <br />
                        พื้นหลังเดียวกันทั้งชุด · รอภาพจริง
                      </>,
                      <>
                        Product photo [C5]
                        <br />
                        Uniform background · Pending
                      </>,
                    )}
                  </span>
                </div>
                <div className="product-content">
                  <span className={item.badgeClass}>{t(item.groupTh, item.groupEn)}</span>
                  <h2>{t(item.nameTh, item.nameEn)}</h2>
                  <p className="product-en-name">{t(`ชื่ออังกฤษ [C1/J1]: ${item.nameEn}`, `Thai name [C1]: ${item.nameTh}`)}</p>
                  <dl className="product-specs">
                    <div>
                      <dt>{t('ขนาดบรรจุ [C4]', 'Volume [C4]')}</dt>
                      <dd>{t(item.volumeTh, item.volumeEn)}</dd>
                    </div>
                    <div>
                      <dt>{t('แอลกอฮอล์ (%) [C4]', 'ABV (%) [C4]')}</dt>
                      <dd>{t(item.abvTh, item.abvEn)}</dd>
                    </div>
                  </dl>
                  <p>{t(item.descTh, item.descEn)}</p>
                  <Link className="button button-secondary" to="/contact/">
                    {t('ติดต่อสอบถาม', 'Inquire')}
                  </Link>
                  <span className="no-price-note">{t('ไม่แสดงราคา · ไม่มีระบบสั่งซื้อออนไลน์ [K1]', 'No price displayed · No online checkout [K1]')}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}
