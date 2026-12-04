import { KhitBand } from '../components/Khit'
import { OFFICE } from '../data/locations'
import { SITE } from '../data/site'
import { CATEGORIES, readLog, useConsent, type LogEntry } from '../lib/consent'
import { clock, fullDate } from '../lib/format'
import { Link, useLang } from '../lib/i18n'
import { PHOTOS } from '../lib/photos'
import type { Bi } from '../lib/types'
import { useTitle } from '../lib/useTitle'
import './InfoPages.css'

const ACTION: Record<LogEntry['action'], Bi> = {
  'accept-all': { th: 'ยอมรับทั้งหมด', en: 'Accepted all' },
  'reject-all': { th: 'ปฏิเสธที่ไม่จำเป็น', en: 'Rejected non-essential' },
  custom: { th: 'ตั้งค่าเอง', en: 'Saved custom settings' },
}

export default function PrivacyPage() {
  const { lang, t, pick } = useLang()
  useTitle(t('นโยบายความเป็นส่วนตัว', 'Privacy policy'))
  const { choices, openSettings } = useConsent()
  const log = readLog().slice().reverse()

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ol className="crumbs">
            <li>
              <Link to="/">{t('หน้าแรก', 'Home')}</Link>
            </li>
            <li aria-current="page">{t('นโยบายความเป็นส่วนตัว', 'Privacy policy')}</li>
          </ol>
          <h1>{t('นโยบายความเป็นส่วนตัวและคุกกี้', 'Privacy and cookie policy')}</h1>
          <p className="lede">
            {t(
              'ประกาศตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 ฉบับร่างสำหรับเว็บต้นแบบ ให้ฝ่ายกฎหมายของบริษัทตรวจก่อนเปิดใช้งานจริง',
              'Notice under the Personal Data Protection Act B.E. 2562 (2019) (PDPA). This is a draft for the prototype site; the company’s legal team must review it before the site goes live.',
            )}
          </p>
        </div>
      </header>
      <KhitBand motifs={['grain', 'grain', 'diamond']} cell={4} />

      <div className="band">
        <div className="wrap prose legal">
          <h2>{t('ใครเป็นผู้ควบคุมข้อมูล', 'Who is responsible for your data')}</h2>
          <p>
            {t(
              `${SITE.company} ที่อยู่ ${pick(OFFICE.address)} อีเมล ${SITE.email} โทร ${SITE.phone}`,
              `The data controller is ${SITE.companyEn}, ${pick(OFFICE.address)}. Email ${SITE.email}, phone ${SITE.phone}.`,
            )}
          </p>

          <h2>{t('ข้อมูลที่เราเก็บและเหตุผล', 'What we collect and why')}</h2>
          <ul>
            <li>
              <strong>{t('ฟอร์มติดต่อ ฟอร์มจัดเลี้ยง และฟอร์มพาร์ทเนอร์', 'Contact, catering and partner forms.')}</strong>{' '}
              {t(
                'ชื่อ เบอร์โทร อีเมล LINE ID และข้อความที่คุณกรอก เพื่อตอบคำถาม จัดทำใบเสนอราคา หรือพิจารณาการเป็นพาร์ทเนอร์ ฐานทางกฎหมายคือการดำเนินการตามคำขอของคุณก่อนเข้าทำสัญญา',
                'Your name, phone number, email address, LINE ID and the message you write, used to answer your questions, prepare quotes or consider partner applications. The legal basis is taking steps at your request before entering into a contract.',
              )}
            </li>
            <li>
              <strong>{t('ข่าวสารทางอีเมลหรือ LINE', 'News by email or LINE.')}</strong>{' '}
              {t(
                'เฉพาะเมื่อคุณติ๊กยินยอมแยกต่างหาก ฐานทางกฎหมายคือความยินยอม ถอนได้ทุกเมื่อ',
                'Only if you tick the separate consent box. The legal basis is your consent, which you can withdraw at any time.',
              )}
            </li>
            <li>
              <strong>{t('การยืนยันอายุ', 'Age check.')}</strong>{' '}
              {t(
                'เราไม่เก็บวันเกิด เครื่องของคุณจำเพียงผลว่าอยู่กลุ่มอายุ 20 ปีขึ้นไปหรือไม่ เป็นเวลา 30 วัน',
                'We do not keep your date of birth. Your device only remembers whether you are aged 20 or over, for 30 days.',
              )}
            </li>
          </ul>
          <p>
            {t(
              'เราไม่ขอสำเนาบัตรประชาชนผ่านเว็บไซต์ และไม่ขายข้อมูลส่วนบุคคลให้ผู้อื่น',
              'We do not ask for copies of identity cards through the website, and we do not sell personal data to anyone.',
            )}
          </p>

          <h2>{t('เก็บนานแค่ไหน', 'How long we keep it')}</h2>
          <p>
            {t(
              'ข้อมูลจากฟอร์มเก็บไม่เกิน 2 ปีนับจากการติดต่อครั้งล่าสุด ข้อมูลพาร์ทเนอร์ที่ทำสัญญาแล้วเก็บตามอายุสัญญาและตามที่กฎหมายบัญชีกำหนด',
              'Form data is kept for no more than 2 years from your last contact with us. Data about partners under contract is kept for the length of the contract and as accounting law requires.',
            )}
          </p>

          <h2>{t('ใครเห็นข้อมูลบ้าง', 'Who can see it')}</h2>
          <p>
            {t(
              'ข้อมูลที่ส่งผ่านฟอร์มเข้าสู่ระบบหลังบ้านของเว็บ ทีมเว็บไซต์และผู้ดูแลระบบของบริษัทเป็นผู้อ่าน แล้วส่งต่อให้ทีมขายหรือทีมบริการลูกค้าที่ดูแลเรื่องนั้น ผู้ให้บริการระบบอีเมลหรือ LINE ที่เราใช้อาจประมวลผลข้อมูลด้วย ภายใต้สัญญาที่กำหนดให้รักษาความลับ',
              'Form submissions go to the website’s back office. The company’s web team and administrators read them there and pass each one to the sales or customer service team that handles it. The email and LINE services we use may also process the data, under contracts that require them to keep it confidential.',
            )}
          </p>

          <h2 id="clicks">{t('จำนวนคลิกลิงก์ออก', 'Counting outbound clicks')}</h2>
          <p>
            {t(
              'เมื่อคุณคลิกลิงก์ไปยังเว็บไซต์ของพาร์ทเนอร์หรือร้านค้าออนไลน์ เว็บจะนับการคลิกนั้นแบบไม่ระบุตัวตน โดยบันทึกเพียงว่าคลิกลิงก์ใด เมื่อไร และจากหน้าไหน ไม่บันทึกชื่อ ไม่มีรหัสประจำเครื่อง และไม่ใช้คุกกี้ บริษัทใช้ตัวเลขนี้รายงานจำนวนผู้เข้าชมที่ส่งต่อไปยังพาร์ทเนอร์ ข้อมูลนี้ไม่เชื่อมโยงกับตัวคุณ',
              'When you click a link to a partner’s website or to an online shop, the site counts the click anonymously. It records only which link was clicked, when, and from which page: no name, no device ID and no cookie. The company uses these counts to report how many visitors it refers to partners. They are not linked to you.',
            )}
          </p>

          <h2>{t('สิทธิของคุณ', 'Your rights')}</h2>
          <p>
            {t(
              `ขอดู ขอสำเนา ขอแก้ไข ขอลบ ขอระงับ หรือคัดค้านการใช้ข้อมูล และขอโอนย้ายข้อมูล ติดต่อได้ที่ ${SITE.email} เราจะตอบภายใน 30 วัน หากเห็นว่าเราใช้ข้อมูลไม่ถูกต้อง ร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคลได้`,
              `You can ask to see your data, get a copy, correct it, delete it, restrict or object to its use, and have it transferred. Write to ${SITE.email} and we will reply within 30 days. If you think we have used your data wrongly, you can complain to the Office of the Personal Data Protection Committee.`,
            )}
          </p>

          <h2 id="cookies">{t('นโยบายคุกกี้', 'Cookie policy')}</h2>
          <p>
            {t(
              'คุกกี้ที่ไม่จำเป็นปิดไว้ตั้งแต่ต้น และจะทำงานเมื่อคุณเปิดเองเท่านั้น',
              'Non-essential cookies are off from the start and only run if you turn them on yourself.',
            )}
          </p>
          <table className="legal-table">
            <thead>
              <tr>
                <th scope="col">{t('ประเภท', 'Type')}</th>
                <th scope="col">{t('ใช้ทำอะไร', 'What it does')}</th>
                <th scope="col">{t('ตอนนี้', 'Now')}</th>
              </tr>
            </thead>
            <tbody>
              {CATEGORIES.map((c) => (
                <tr key={c.id}>
                  <th scope="row">{pick(c.name)}</th>
                  <td>{pick(c.text)}</td>
                  <td>
                    {c.id === 'necessary'
                      ? t('เปิดตลอด', 'Always on')
                      : choices
                        ? choices[c.id]
                          ? t('เปิด', 'On')
                          : t('ปิด', 'Off')
                        : t('ยังไม่ได้เลือก', 'Not chosen yet')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            <button type="button" className="btn btn--primary btn--small" onClick={openSettings}>
              {t('เปลี่ยนการตั้งค่าคุกกี้', 'Change cookie settings')}
            </button>
          </p>
          {log.length > 0 && (
            <>
              <h3>{t('ประวัติการตั้งค่าในเครื่องนี้', 'Settings history on this device')}</h3>
              <ul>
                {log.slice(0, 5).map((l) => (
                  <li key={l.at}>
                    {t(
                      `${fullDate(l.at, lang)} เวลา ${clock(l.at, lang)} น. ${pick(ACTION[l.action])}`,
                      `${fullDate(l.at, lang)} at ${clock(l.at, lang)}: ${pick(ACTION[l.action])}`,
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2 id="credits">{t('เครดิตภาพ', 'Photo credits')}</h2>
          {PHOTOS.length > 0 ? (
            <ul className="credits">
              {PHOTOS.map((p) => (
                <li key={p.slug}>
                  <a href={p.source} target="_blank" rel="noopener noreferrer">
                    {p.title}
                  </a>{' '}
                  {t(`โดย ${p.author} สัญญาอนุญาต`, `by ${p.author}, licence`)}{' '}
                  <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">
                    {p.license}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p>{t('ยังไม่มีภาพถ่ายบนเว็บ', 'There are no photos on the site yet.')}</p>
          )}
          <p>
            {t(
              'ภาพขวด กระป๋อง ของที่ระลึก และลายขิดทั้งหมดเป็นภาพวาดประกอบที่ทำขึ้นสำหรับเว็บนี้',
              'All pictures of bottles, cans, merchandise and khit patterns are illustrations made for this site.',
            )}
          </p>
        </div>
      </div>
    </>
  )
}
