import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { MockForm } from '../components/FormKit'
import { KhitBand, KhitMotif } from '../components/Khit'
import { OutLink } from '../components/OutLink'
import { REGIONS } from '../data/locations'
import { PARTNER_TYPE, PARTNERS } from '../data/partners'
import { SITE } from '../data/site'
import { Link, useLang } from '../lib/i18n'
import type { Partner, Region } from '../lib/types'
import { useTitle } from '../lib/useTitle'
import './InfoPages.css'

const WAYS = [
  {
    motif: 'diamond' as const,
    title: { th: 'ร้านอาหารและร้านของฝาก', en: 'Restaurants and souvenir shops' },
    text: {
      th: 'วางเครื่องดื่มทุ่งหอมและของที่ระลึกในร้าน ร้านที่มีใบอนุญาตจำหน่ายสุราเลือกสาโทได้ด้วย',
      en: 'Stock Thung Hom drinks and merchandise. Shops with an alcohol licence can carry the sato too.',
    },
  },
  {
    motif: 'hook' as const,
    title: { th: 'ตัวแทนจำหน่ายรายพื้นที่', en: 'Area distributors' },
    text: {
      th: 'บริษัทที่มีช่องทางขาย คลังสินค้า และทีมขายในจังหวัดของตัวเอง รับสิทธิ์เป็นตัวแทนของพื้นที่นั้น',
      en: 'Companies with sales channels, a warehouse and a sales team in their province can represent us there.',
    },
  },
  {
    motif: 'flower' as const,
    title: { th: 'ทำงานร่วมกัน', en: 'Working together' },
    text: {
      th: 'กลุ่มทอผ้า กลุ่มชาวนา ร้านกาแฟ และแบรนด์อีสานที่อยากทำของด้วยกัน',
      en: 'Weaving groups, farmers, cafés and Isan brands who want to make something with us.',
    },
  },
]

/** Partner list with a link out to each partner's own site (UC09); every click is counted (UC13) */
function Directory() {
  const { t, pick } = useLang()
  const [type, setType] = useState<Partner['type'] | 'all'>('all')
  const [region, setRegion] = useState<Region | 'all'>('all')
  const types = (Object.keys(PARTNER_TYPE) as Partner['type'][]).filter((x) => PARTNERS.some((p) => p.type === x))
  const regions = REGIONS.filter((r) => PARTNERS.some((p) => p.region === r.id))
  const list = PARTNERS.filter((p) => (type === 'all' || p.type === type) && (region === 'all' || p.region === region))

  return (
    <section id="directory" className="band band--rice" aria-labelledby="dir-title">
      <div className="wrap">
        <div className="band__head">
          <h2 id="dir-title">{t('พาร์ทเนอร์ของเรา', 'Our partners')}</h2>
          <p>{t('กดเข้าไปดูเว็บไซต์ของพาร์ทเนอร์แต่ละรายได้โดยตรง', 'Visit each partner’s own website.')}</p>
        </div>
        <p className="notice notice--warn directory__sample">
          {t(
            'ตอนนี้ยังไม่มีพาร์ทเนอร์ที่แต่งตั้งแล้ว รายการด้านล่างเป็นตัวอย่างการแสดงผล ลิงก์ไปที่ example.com',
            'No partners have been appointed yet. The list below only shows how it will look; links go to example.com.',
          )}
        </p>
        <div className="locations__filters">
          <div className="chips" role="group" aria-label={t('ประเภทพาร์ทเนอร์', 'Partner type')}>
            <button type="button" className="chip" aria-pressed={type === 'all'} onClick={() => setType('all')}>
              {t('ทุกประเภท', 'All types')}
            </button>
            {types.map((x) => (
              <button key={x} type="button" className="chip" aria-pressed={type === x} onClick={() => setType(x)}>
                {pick(PARTNER_TYPE[x])}
              </button>
            ))}
          </div>
          <div className="chips" role="group" aria-label={t('ภูมิภาค', 'Region')}>
            <button type="button" className="chip" aria-pressed={region === 'all'} onClick={() => setRegion('all')}>
              {t('ทุกภาค', 'All regions')}
            </button>
            {regions.map((r) => (
              <button key={r.id} type="button" className="chip" aria-pressed={region === r.id} onClick={() => setRegion(r.id)}>
                {pick(r.name)}
              </button>
            ))}
          </div>
        </div>
        {list.length > 0 ? (
          <ul className="directory">
            {list.map((p) => (
              <li key={p.id} className="dist">
                {p.sample && <span className="dist__sample">{t('ตัวอย่าง', 'Sample')}</span>}
                <p className="partner__type">{pick(PARTNER_TYPE[p.type])}</p>
                <h3>{pick(p.name)}</h3>
                <p className="dist__area">{pick(p.provinces)}</p>
                <p>{pick(p.text)}</p>
                {(p.phone || p.line) && (
                  <p className="dist__contact">
                    {p.phone && <span>{t('โทร', 'Tel.')} {p.phone}</span>}
                    {p.line && <span>LINE {p.line}</span>}
                  </p>
                )}
                <OutLink href={p.url} track={{ kind: 'partner', id: p.id }} className="btn btn--ghost btn--small partner__visit">
                  {t('ไปที่เว็บไซต์', 'Visit website')} <ExternalLink aria-hidden="true" />
                </OutLink>
              </li>
            ))}
          </ul>
        ) : (
          <div className="directory__empty">
            <h3>{t('ยังไม่มีพาร์ทเนอร์ที่ตรงกับตัวเลือกนี้', 'No partners match yet')}</h3>
            <p>{t('ถ้าบริษัทของคุณอยู่ในกลุ่มนี้ สมัครเป็นพาร์ทเนอร์รายแรกได้เลย', 'If that sounds like your business, you could be the first.')}</p>
            <a href="#apply" className="btn btn--primary btn--small">
              {t('สมัครเป็นพาร์ทเนอร์', 'Become a partner')}
            </a>
          </div>
        )}
      </div>
    </section>
  )
}

export default function PartnersPage() {
  const { t, pick } = useLang()
  useTitle(t('พาร์ทเนอร์และตัวแทนจำหน่าย', 'Partners and distributors'))
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ol className="crumbs">
            <li>
              <Link to="/">{t('หน้าแรก', 'Home')}</Link>
            </li>
            <li aria-current="page">{t('พาร์ทเนอร์', 'Partners')}</li>
          </ol>
          <h1>{t('พาเครื่องดื่มอีสานไปถึงพื้นที่ของคุณ', 'Bring Isan drinks to your area')}</h1>
          <p className="lede">
            {t('สำหรับร้านค้าและบริษัทเท่านั้น คุยกันก่อนได้ ไม่มีข้อผูกมัด', 'For shops and businesses only. Talk to us first, no commitment.')}
          </p>
          <a href="#apply" className="btn btn--turmeric">
            {t('สมัครเป็นพาร์ทเนอร์', 'Become a partner')}
          </a>
        </div>
      </header>
      <KhitBand motifs={['hook', 'diamond', 'hook', 'flower']} cell={4} />

      <section className="band" aria-labelledby="ways">
        <div className="wrap">
          <div className="band__head">
            <h2 id="ways">{t('ร่วมงานกับเราได้ 3 แบบ', 'Three ways to work with us')}</h2>
          </div>
          <ul className="icon-list icon-list--3">
            {WAYS.map((w) => (
              <li key={w.title.en}>
                <KhitMotif name={w.motif} size={32} color="var(--pink-ink)" />
                <h3>{pick(w.title)}</h3>
                <p>{pick(w.text)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Directory />

      <section className="band" aria-labelledby="start">
        <div className="wrap">
          <h2 id="start" className="related__title">
            {t('เริ่มอย่างไร', 'How to start')}
          </h2>
          <ol className="steps">
            <li>
              <h3>{t('ส่งข้อมูลบริษัท', 'Tell us about your business')}</h3>
              <p>{t('พื้นที่ที่ดูแล ช่องทางขาย และสินค้าที่สนใจ', 'Your area, how you sell, and which products interest you.')}</p>
            </li>
            <li>
              <h3>{t('ทีมขายติดต่อกลับ', 'Our sales team gets in touch')}</h3>
              <p>{t('ภายใน 5 วันทำการ เพื่อนัดคุยและส่งตัวอย่างสินค้า', 'Within 5 working days, to arrange a call and send samples.')}</p>
            </li>
            <li>
              <h3>{t('รับข้อเสนอและเงื่อนไข', 'Receive our offer and terms')}</h3>
              <p>
                {t(
                  'ราคาส่ง พื้นที่ดูแล และเอกสารที่ต้องใช้ เช่น ใบอนุญาตจำหน่ายสุรา',
                  'Trade prices, your area, and the documents needed, such as an alcohol sales licence.',
                )}
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section id="apply" className="band band--rice" aria-labelledby="apply-title">
        <div className="wrap form-wrap">
          <div className="form-panel">
            <h2 id="apply-title">{t('ข้อมูลบริษัทของคุณ', 'About your business')}</h2>
            <p>
              {t(
                `ทีมขายของ${SITE.brand}จะใช้ข้อมูลนี้พิจารณาและติดต่อกลับเท่านั้น`,
                `The ${SITE.brandEn} sales team will use this only to review your application and contact you.`,
              )}
            </p>
            <MockForm
              kind="partner"
              idPrefix="par"
              purpose={t(
                'เพื่อพิจารณาและติดต่อกลับเรื่องการเป็นพาร์ทเนอร์หรือตัวแทนจำหน่าย',
                'to review your application and contact you about becoming a partner or distributor',
              )}
              sendLabel={t('ส่งข้อมูลให้ทีมขาย', 'Send to our sales team')}
              doneTitle={t('ทีมขายได้รับข้อมูลแล้ว', 'Our sales team has your details')}
              doneText={t('จะติดต่อกลับภายใน 5 วันทำการ', 'We will be in touch within 5 working days.')}
              rows={[
                [
                  { name: 'company', label: t('ชื่อบริษัทหรือชื่อร้าน', 'Company or shop name'), required: true, autoComplete: 'organization' },
                  { name: 'legal', label: t('ชื่อนิติบุคคลตามจดทะเบียน', 'Registered company name') },
                ],
                [
                  { name: 'name', label: t('ชื่อผู้ติดต่อ', 'Contact name'), required: true, autoComplete: 'name' },
                  { name: 'role', label: t('ตำแหน่ง', 'Job title'), autoComplete: 'organization-title' },
                ],
                [
                  { name: 'phone', label: t('เบอร์โทร', 'Phone'), type: 'tel', required: true, autoComplete: 'tel', inputMode: 'tel' },
                  { name: 'line', label: 'LINE ID' },
                  { name: 'email', label: t('อีเมล', 'Email'), type: 'email', autoComplete: 'email' },
                ],
                [
                  {
                    name: 'area',
                    label: t('พื้นที่ที่ดูแล', 'Area you cover'),
                    required: true,
                    hint: t('จังหวัดหรืออำเภอ เช่น ขอนแก่น มหาสารคาม', 'Provinces or districts, e.g. Khon Kaen, Maha Sarakham'),
                  },
                  {
                    name: 'way',
                    label: t('รูปแบบที่สนใจ', 'Partnership type'),
                    type: 'select',
                    required: true,
                    options: WAYS.map((w) => pick(w.title)),
                  },
                ],
                [
                  {
                    name: 'channel',
                    label: t('ช่องทางขายหลัก', 'Main sales channel'),
                    type: 'select',
                    options: t(
                      ['หน้าร้าน', 'ร้านค้าส่ง', 'ร้านอาหารและโรงแรม', 'ร้านของฝาก', 'อื่น ๆ'],
                      ['Shop', 'Wholesale', 'Restaurants and hotels', 'Souvenir shop', 'Other'],
                    ),
                  },
                  {
                    name: 'licence',
                    label: t('ใบอนุญาตจำหน่ายสุรา', 'Alcohol sales licence'),
                    type: 'select',
                    options: t(
                      ['มีแล้ว', 'กำลังยื่นขอ', 'ไม่มี สนใจเฉพาะสินค้าไม่มีแอลกอฮอล์'],
                      ['Yes', 'Applying', 'No, alcohol-free products only'],
                    ),
                  },
                ],
                [
                  {
                    name: 'site',
                    label: t('เว็บไซต์หรือเพจของร้าน', 'Your website or page'),
                    hint: t('ถ้าได้เป็นพาร์ทเนอร์ เราจะลิงก์ไปที่นี่จากหน้าพาร์ทเนอร์', 'If we partner up, we will link to it from this page.'),
                  },
                ],
                [
                  {
                    name: 'more',
                    label: t('รายละเอียดเพิ่มเติม', 'Anything else'),
                    type: 'textarea',
                    hint: t('แบรนด์ที่จำหน่ายอยู่ ปริมาณที่คาดไว้ต่อเดือน หรือคำถามอื่น', 'Brands you sell, expected monthly volume, or any questions.'),
                  },
                ],
              ]}
            />
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="faq">
        <div className="wrap">
          <h2 id="faq" className="related__title">
            {t('คำถามที่พบบ่อย', 'Questions')}
          </h2>
          <div className="faq">
            <details>
              <summary>{t('ร้านเล็ก ๆ สมัครได้ไหม', 'Can a small shop apply?')}</summary>
              <p>
                {t(
                  'ได้ ร้านอาหารและร้านของฝากไม่มีขั้นต่ำสำหรับเครื่องดื่มทุ่งหอมและของที่ระลึก',
                  'Yes. There is no minimum order for Thung Hom drinks and merchandise.',
                )}
              </p>
            </details>
            <details>
              <summary>{t('อยากขายสาโทต้องมีอะไรบ้าง', 'What do I need to sell the sato?')}</summary>
              <p>
                {t(
                  'ใบอนุญาตจำหน่ายสุราที่ยังไม่หมดอายุ ร้านต้องมีหน้าร้าน และไม่ขายสาโทผ่านช่องทางออนไลน์ ทีมขายจะขอดูเอกสารก่อนส่งสินค้า',
                  'A valid alcohol sales licence and a physical shop. The sato may not be sold online. Our sales team will check your documents before the first delivery.',
                )}
              </p>
            </details>
            <details>
              <summary>{t('ตัวแทนจำหน่ายได้สิทธิ์เฉพาะพื้นที่ไหม', 'Do distributors get an exclusive area?')}</summary>
              <p>
                {t(
                  'ตัวแทนแต่ละรายดูแลพื้นที่ที่ตกลงกันในสัญญา และจะมีชื่อพร้อมลิงก์ไปเว็บไซต์อยู่ในรายชื่อพาร์ทเนอร์บนหน้านี้',
                  'Each distributor covers the area agreed in their contract, and is listed on this page with a link to their website.',
                )}
              </p>
            </details>
            <details>
              <summary>{t('รู้ได้อย่างไรว่ามีคนกดมาที่เว็บของเรา', 'Will we know how many visitors you send us?')}</summary>
              <p>
                {t(
                  'เว็บนับจำนวนครั้งที่มีคนกดลิงก์ไปเว็บไซต์ของพาร์ทเนอร์แต่ละราย แบบไม่ระบุตัวตน ทีมงานส่งสรุปให้พาร์ทเนอร์ได้ทุกเดือน',
                  'Yes. The site counts clicks through to each partner’s website, anonymously, and our team can send you a monthly summary.',
                )}
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  )
}
