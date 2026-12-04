import { useAudience } from '../lib/audience'
import { Link, useLang } from '../lib/i18n'
import { useTitle } from '../lib/useTitle'

export default function HomePage() {
  const { isAdult } = useAudience()
  const { t } = useLang()
  useTitle(t('หน้าแรก', 'Home'))

  return (
    <section className="view">
      <div className="container">
        {/* 1. Hero */}
        <section className="home-hero" aria-labelledby="home-title">
          <div className="home-hero-copy">
            <h1 className="view-heading" id="home-title" tabIndex={-1}>
              {t('บ้านหวานใจ ในแบบที่อยากเล่า', 'Boon Baan Waanjai, told our way')}
            </h1>
            <p className="lead">
              {t(
                'เรื่องราวและหมวดผลิตภัณฑ์ของบริษัท รอข้อความและภาพที่อนุมัติแล้ว (B3 / D1 / J1)',
                'Brand story and product categories — awaiting approved copy and photography (B3 / D1 / J1).',
              )}
            </p>
            <div className="actions">
              <Link className="button" to="/products/">
                {t('ดูผลิตภัณฑ์', 'View products')}
              </Link>
              <Link className="text-link" to="/contact/">
                {t('ติดต่อสอบถาม', 'Contact us')}
              </Link>
            </div>
          </div>
          <div className="visual-slot visual-slot--hero" role="img" aria-label={t('กราฟิกตัวอย่างสำหรับภาพหลัก รอภาพจริงจากบริษัท', 'Hero visual placeholder awaiting company photo')}>
            <span className="visual-caption">{t('พื้นที่ภาพหลักแนวนอน 1920px+ · รอภาพจริง [B3]', 'Hero landscape photo 1920px+ · Pending [B3]')}</span>
          </div>
        </section>

        {/* 2. Story Preview */}
        <section className="section section--ruled" aria-labelledby="home-story-title">
          <div className="home-story">
            <div>
              <h2 id="home-story-title">
                {t('เรื่องเล่าจากบ้าน', 'Story from home')} <span className="req-tag">D1</span>
              </h2>
              <p>
                {t(
                  'พื้นที่ข้อความเล่าเรื่องแบรนด์สำหรับหน้าแรก (2–3 ย่อหน้า) ที่มาและแนวคิดของบ้าน ข้อความจริงรอการตรวจสอบและอนุมัติ',
                  'Home page brand story placeholder (2–3 paragraphs) covering brand origin and philosophy — awaiting approved copy.',
                )}
              </p>
              <Link className="text-link" to="/story/">
                {t('อ่านเรื่องราวของเรา', 'Read our story')}
              </Link>
            </div>
            <div className="visual-slot visual-slot--landscape visual-slot--sage" role="img" aria-label={t('ภาพประกอบเรื่องราวตัวอย่าง รอภาพจริง', 'Story visual placeholder awaiting photo')}>
              <span className="visual-caption">{t('ภาพบรรยากาศ/เรื่องราว · รอภาพจริง [B3]', 'Atmosphere / story photo · Pending [B3]')}</span>
            </div>
          </div>
        </section>

        {/* 3. Branch Finder */}
        <section className="section" aria-labelledby="home-branch-title">
          <div className="section-head">
            <h2 id="home-branch-title">
              {t('ค้นหาสาขา', 'Find branches')} <span className="req-tag">E1–E2</span>
            </h2>
            <p>{t('ตัวอย่างข้อมูลสถานที่ ไม่แสดงที่อยู่หรือพิกัดที่ยังไม่ยืนยัน', 'Sample location preview — no unverified addresses or map pins shown.')}</p>
          </div>
          <ol className="step-list">
            <li className="step-item">
              <h3>{t('เลือกสถานที่', 'Choose location')}</h3>
              <p>{t('รายชื่อสาขา ร้านอาหาร โรงแรม และร้านค้าที่วางจำหน่าย รอข้อมูลจริง [E1]', 'List of restaurants, hotels, and shops stocking products — pending [E1].')}</p>
            </li>
            <li className="step-item">
              <h3>{t('ดูข้อมูลติดต่อ', 'View details')}</h3>
              <p>{t('ประเภท จังหวัด และที่อยู่ของแต่ละแห่ง รอข้อมูลจริง [E1]', 'Outlet type, province, and address for each location — pending [E1].')}</p>
            </li>
            <li className="step-item">
              <h3>{t('เปิดแผนที่', 'Open map')}</h3>
              <p>{t('ลิงก์แผนที่ Google Maps ของแต่ละร้าน รอข้อมูลจริง [E2]', 'Google Maps link for each store — pending [E2].')}</p>
            </li>
          </ol>
          <div className="sample-rows">
            <p>
              <strong>{t('สาขาตัวอย่าง 1 · ร้านอาหาร', 'Sample branch 1 · Restaurant')}</strong> — {t('จังหวัดตัวอย่าง 1 · รอที่อยู่และลิงก์ Google Maps', 'Sample province 1 · Pending address & Google Maps')}
            </p>
            <p>
              <strong>{t('สาขาตัวอย่าง 2 · โรงแรม', 'Sample branch 2 · Hotel')}</strong> — {t('จังหวัดตัวอย่าง 2 · รอที่อยู่และลิงก์ Google Maps', 'Sample province 2 · Pending address & Google Maps')}
            </p>
            <p>
              <strong>{t('สาขาตัวอย่าง 3 · ร้านค้า', 'Sample branch 3 · Shop')}</strong> — {t('จังหวัดตัวอย่าง 3 · รอที่อยู่และลิงก์ Google Maps', 'Sample province 3 · Pending address & Google Maps')}
            </p>
          </div>
          <Link className="text-link" to="/branches/">
            {t('ดูหน้าสาขา', 'View branches page')}
          </Link>
        </section>

        {/* 4. House Activities */}
        <section className="section section--soft" aria-labelledby="home-events-title">
          <div className="section-head">
            <h2 id="home-events-title">
              {t('กิจกรรมของบ้าน', 'Activities & events')} <span className="req-tag">D4</span>
            </h2>
            <p>{t('พื้นที่รายการกิจกรรมเมื่อมีข้อมูลและภาพที่ได้รับอนุญาต', 'Event showcase area awaiting approved descriptions, dates, and photography.')}</p>
          </div>
          <div className="grid-2">
            <article className="content-card">
              <div className="visual-slot visual-slot--landscape" role="img" aria-label={t('กราฟิกตัวอย่างกิจกรรม รอภาพจริง', 'Event placeholder')}>
                <span className="visual-caption">{t('ภาพกิจกรรมตัวอย่าง · รอข้อมูลจริง [D4]', 'Sample event photo · Pending [D4]')}</span>
              </div>
              <h3>{t('หัวข้อกิจกรรมรอข้อมูลจริง', 'Event title pending')}</h3>
              <p>{t('คำอธิบายและวันจัดกิจกรรมจะเพิ่มเมื่อบริษัทตรวจสอบแล้ว', 'Description and event date will be added after company review.')}</p>
            </article>
            <article className="content-card">
              <div className="visual-slot visual-slot--landscape visual-slot--sage" role="img" aria-label={t('กราฟิกตัวอย่างกิจกรรม รอภาพจริง', 'Event placeholder')}>
                <span className="visual-caption">{t('ภาพกิจกรรมตัวอย่าง · รอข้อมูลจริง [D4]', 'Sample event photo · Pending [D4]')}</span>
              </div>
              <h3>{t('หัวข้อกิจกรรมรอข้อมูลจริง', 'Event title pending')}</h3>
              <p>{t('คำอธิบายและวันจัดกิจกรรมจะเพิ่มเมื่อบริษัทตรวจสอบแล้ว', 'Description and event date will be added after company review.')}</p>
            </article>
          </div>
          <Link className="text-link" to="/portfolio/">
            {t('ดูผลงานและกิจกรรม', 'View portfolio & events')}
          </Link>
        </section>

        {/* 5. Four Product Categories (C2) */}
        <section className="section" aria-labelledby="home-products-title">
          <div className="section-head">
            <h2 id="home-products-title">
              {t('หมวดผลิตภัณฑ์', 'Product categories')} <span className="req-tag">C1–C5</span>
            </h2>
            <p>
              {t(
                'แบ่ง 4 กลุ่มตามตารางขอข้อมูลสินค้า (ไม่แสดงราคา) — ซ่อนหมวดแอลกอฮอล์อัตโนมัติสำหรับผู้มีอายุต่ำกว่า 20 ปี',
                '4 categories matching the product sheet (no prices shown) — alcoholic category automatically hidden for under-20 visitors.',
              )}
            </p>
          </div>
          <div className="category-list">
            {isAdult && (
              <article className="category-row category-row--home">
                <h3 className="category-name">{t('สาโทมีแอลกอฮอล์', 'Alcoholic Sato')}</h3>
                <p className="category-description">
                  {t('พื้นที่แสดงข้อมูลผลิตภัณฑ์ ขนาดบรรจุ และปริมาณแอลกอฮอล์ (%) ที่ผ่านการยืนยันจากบริษัท — ข้อมูลตัวอย่าง [C2/C4]', 'Sample category slot for alcoholic sato with volume and ABV (%) awaiting company product sheet [C2/C4].')}
                </p>
                <div className="category-stamp" role="img" aria-label={t('กราฟิกตัวอย่างหมวดผลิตภัณฑ์ รอข้อมูลจริง', 'Category visual stand-in')}>
                  {t(
                    <>
                      ภาพตัวอย่าง
                      <br />
                      รอข้อมูลจริง
                    </>,
                    <>
                      Sample visual
                      <br />
                      Pending
                    </>,
                  )}
                </div>
              </article>
            )}
            <article className="category-row category-row--home">
              <h3 className="category-name">{t('สาโทไม่มีแอลกอฮอล์', 'Non-Alcoholic Sato')}</h3>
              <p className="category-description">
                {t('พื้นที่แสดงชื่อ คำบรรยาย และขนาดบรรจุของเครื่องดื่มไม่มีแอลกอฮอล์ที่บริษัทส่งมาให้ตรวจสอบ — ข้อมูลตัวอย่าง [C2/C4]', 'Sample slot for non-alcoholic sato name, description, and volume awaiting company data [C2/C4].')}
              </p>
              <div className="category-stamp" role="img" aria-label={t('กราฟิกตัวอย่างหมวดผลิตภัณฑ์ รอข้อมูลจริง', 'Category visual stand-in')}>
                {t(
                  <>
                    ภาพตัวอย่าง
                    <br />
                    รอข้อมูลจริง
                  </>,
                  <>
                    Sample visual
                    <br />
                    Pending
                  </>,
                )}
              </div>
            </article>
            <article className="category-row category-row--home">
              <h3 className="category-name">{t('ชุดหมักสาโท', 'Sato Brewing Kits')}</h3>
              <p className="category-description">
                {t('พื้นที่สำหรับชุดหมักสาโท รายละเอียดชุดอุปกรณ์ และภาพถ่ายพื้นหลังเดียวกันทั้งชุด — ข้อมูลตัวอย่าง [C2/C5]', 'Sample slot for sato brewing kits, descriptions, and uniform-background photography [C2/C5].')}
              </p>
              <div className="category-stamp" role="img" aria-label={t('กราฟิกตัวอย่างหมวดผลิตภัณฑ์ รอข้อมูลจริง', 'Category visual stand-in')}>
                {t(
                  <>
                    ภาพตัวอย่าง
                    <br />
                    รอข้อมูลจริง
                  </>,
                  <>
                    Sample visual
                    <br />
                    Pending
                  </>,
                )}
              </div>
            </article>
            <article className="category-row category-row--home">
              <h3 className="category-name">{t('สินค้าวัฒนธรรมอีสาน', 'Isan Cultural Goods')}</h3>
              <p className="category-description">
                {t('พื้นที่สำหรับสินค้าวัฒนธรรมอีสาน ของที่ระลึก และรายละเอียดสินค้า รอรายการจริงจากบริษัท — ข้อมูลตัวอย่าง [C2/C3]', 'Sample slot for Isan cultural goods and merchandise awaiting approved product list [C2/C3].')}
              </p>
              <div className="category-stamp" role="img" aria-label={t('กราฟิกตัวอย่างหมวดผลิตภัณฑ์ รอข้อมูลจริง', 'Category visual stand-in')}>
                {t(
                  <>
                    ภาพตัวอย่าง
                    <br />
                    รอข้อมูลจริง
                  </>,
                  <>
                    Sample visual
                    <br />
                    Pending
                  </>,
                )}
              </div>
            </article>
          </div>
          <div className="actions">
            <Link className="text-link" to="/products/">
              {t('ดูหน้าผลิตภัณฑ์', 'View products page')}
            </Link>
            <Link className="text-link" to="/pairing/">
              {t('ลองฟังก์ชันจับคู่เครื่องดื่ม', 'Try drink pairing')}
            </Link>
          </div>
        </section>

        {/* 6. Catering */}
        <section className="section section--ruled" aria-labelledby="home-catering-title">
          <div className="home-story">
            <div>
              <h2 id="home-catering-title">
                {t('จัดเลี้ยงในโอกาสของคุณ', 'Catering for your occasion')} <span className="req-tag">H1–H2</span>
              </h2>
              <p>{t('รายละเอียดประเภทงาน พื้นที่ให้บริการ และเงื่อนไข รอข้อมูลจริงจากบริษัท', 'Event formats, service areas, and booking conditions — pending company details.')}</p>
              <Link className="button" to="/catering/">
                {t('ดูข้อมูลจัดเลี้ยง', 'View catering details')}
              </Link>
            </div>
            <div className="visual-slot visual-slot--landscape visual-slot--clay" role="img" aria-label={t('ภาพงานจัดเลี้ยงตัวอย่าง รอภาพและสิทธิ์ใช้งาน', 'Catering photo placeholder')}>
              <span className="visual-caption">{t('ภาพงานจัดเลี้ยงที่เคยทำ · รอภาพจริง [H2]', 'Past catering event photo · Pending [H2]')}</span>
            </div>
          </div>
        </section>

        {/* 7. Awards & Certifications */}
        <section className="section" aria-labelledby="home-awards-title">
          <div className="section-head">
            <h2 id="home-awards-title">
              {t('รางวัลและการรับรอง', 'Awards & certifications')} <span className="req-tag">D3</span>
            </h2>
            <p>{t('เว้นพื้นที่สำหรับชื่อรางวัล ปี หน่วยงานที่มอบ และภาพหรือโลโก้ที่บริษัทส่งหลักฐาน', 'Reserved for verified award names, years, awarding bodies, and official emblems.')}</p>
          </div>
          <div className="award-grid">
            {[1, 2, 3].map((n) => (
              <article key={n} className="award-item">
                <div className="award-mark" role="img" aria-label={t('ช่องว่างโลโก้รางวัล รอข้อมูลจริง', 'Award logo placeholder')}>
                  {t('พื้นที่โลโก้', 'Logo slot')}
                </div>
                <div>
                  <h3>{t('ชื่อรางวัลรอข้อมูลจริง', 'Award title pending')}</h3>
                  <p>{t('ผู้มอบและปีรอข้อมูลจริง', 'Awarding body & year pending')}</p>
                </div>
              </article>
            ))}
          </div>
          <Link className="text-link" to="/story/#story-awards">
            {t('ดูส่วนรางวัลในเรื่องราวของเรา', 'View awards in Our Story')}
          </Link>
        </section>

        {/* 8. Latest Articles */}
        <section className="section section--soft" aria-labelledby="home-news-title">
          <div className="section-head">
            <h2 id="home-news-title">
              {t('บทความล่าสุด', 'Latest articles')} <span className="req-tag">G1</span>
            </h2>
            <p>{t('หัวข้อ คำโปรย ภาพปก วันที่ และประเภทเป็นตัวอย่าง รอบทความชุดแรก 3–5 เรื่อง', 'Sample cards for the initial 3–5 articles awaiting approved headlines, covers, dates, and full copy.')}</p>
          </div>
          <div className="grid-3">
            {[
              { n: 3, variant: '' },
              { n: 2, variant: 'visual-slot--sage' },
              { n: 1, variant: 'visual-slot--clay' },
            ].map((item) => (
              <article key={item.n} className="content-card">
                <div
                  className={['visual-slot visual-slot--landscape', item.variant].filter(Boolean).join(' ')}
                  role="img"
                  aria-label={t('กราฟิกตัวอย่างบทความ รอภาพจริง', 'Article cover placeholder')}
                >
                  <span className="visual-caption">{t('ภาพปกบทความตัวอย่าง · รอข้อมูลจริง [G1]', 'Article cover · Pending [G1]')}</span>
                </div>
                <h3>{t(`หัวข้อบทความตัวอย่าง ${item.n}`, `Sample article title ${item.n}`)}</h3>
                <p>{t('คำโปรยตัวอย่าง รอเนื้อหาที่ตรวจสอบแล้ว', 'Sample excerpt awaiting approved article content.')}</p>
                <p className="card-meta">{t('หมวด: หมวดตัวอย่าง · วันที่รอข้อมูลจริง', 'Category: Sample · Date pending')}</p>
                <Link className="text-link" to={`/news/sample-${item.n}/`}>
                  {t('อ่านเนื้อหาตัวอย่าง', 'Read sample article')}
                </Link>
              </article>
            ))}
          </div>
          <Link className="text-link" to="/news/">
            {t('ดูบทความทั้งหมด', 'View all articles')}
          </Link>
        </section>

        {/* 9. Partners */}
        <section className="section" aria-labelledby="home-partners-title">
          <div className="section-head">
            <h2 id="home-partners-title">
              {t('พาร์ทเนอร์ของเรา', 'Our partners')} <span className="req-tag">F1–F3</span>
            </h2>
            <p>{t('รายชื่อ โลโก้ และลิงก์ช่องทางจะเพิ่มเมื่อได้รับการยืนยันและการยินยอมจากร้านค้า', 'Partner names, logos, and links will be published once confirmed and consented.')}</p>
          </div>
          <div className="grid-3">
            {[1, 2, 3].map((n) => (
              <article key={n} className="partner-card">
                <div className="partner-logo" role="img" aria-label={t('ช่องว่างโลโก้ร้าน รอข้อมูลจริง', 'Partner logo placeholder')}>
                  {t('พื้นที่โลโก้ร้าน · รอข้อมูลจริง [F1]', 'Partner logo slot · Pending [F1]')}
                </div>
                <h3>{t('ชื่อร้านรอข้อมูลจริง', 'Partner name pending')}</h3>
              </article>
            ))}
          </div>
          <Link className="text-link" to="/partners/">
            {t('รู้จักพาร์ทเนอร์', 'Meet our partners')}
          </Link>
        </section>

        {/* 9.5 Social Channels (A3) */}
        <section className="section section--ruled" aria-labelledby="home-social-title">
          <div className="social-band">
            <div>
              <h2 id="home-social-title">
                {t('ติดตามช่องทางอย่างเป็นทางการ', 'Official social channels')} <span className="req-tag">A3</span>
              </h2>
              <p>
                {t(
                  'ตำแหน่งวางลิงก์เต็มของ Facebook Page, Instagram และ LINE OA เมื่อบริษัทส่งลิงก์จริงมาแล้วจะเชื่อมปุ่มให้กดเปิดได้ทันที',
                  'Reserved slots for official Facebook Page, Instagram, and LINE OA full URLs — buttons will link live once provided.',
                )}
              </p>
            </div>
            <div className="social-slots" aria-label={t('ช่องทางโซเชียล', 'Social channels')}>
              <span className="social-slot-btn">Facebook Page · {t('รอลิงก์จริง', 'URL pending')}</span>
              <span className="social-slot-btn">Instagram · {t('รอลิงก์จริง', 'URL pending')}</span>
              <span className="social-slot-btn">LINE OA · {t('รอลิงก์จริง', 'URL pending')}</span>
            </div>
          </div>
        </section>

        {/* 10. Closing Contact CTA */}
        <section className="section section--ruled">
          <div className="contact-close">
            <div>
              <h2>{t('อยากสอบถามเพิ่มเติมไหม', 'Have a question or inquiry?')}</h2>
              <p>{t('ใช้ทางติดต่อในแบบเดโมเพื่อดูโครงหน้า ข้อมูลจริงยังรอการยืนยัน', 'Use the demo contact flow to preview the inquiry experience; live company details pending.')}</p>
            </div>
            <div className="actions">
              <Link className="button button-on-dark" to="/contact/">
                {t('ติดต่อเรา', 'Contact us')}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </section>
  )
}
