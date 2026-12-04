import { useState } from 'react'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { MockForm } from '../components/FormKit'
import { KhitBand } from '../components/Khit'
import { MapFrame } from '../components/MapFrame'
import { FacebookIcon, InstagramIcon, LineIcon } from '../components/SocialIcons'
import { BRANCHES } from '../data/locations'
import { SITE } from '../data/site'
import { useAudience } from '../lib/audience'
import { Link, useLang } from '../lib/i18n'
import { useTitle } from '../lib/useTitle'
import './InfoPages.css'

export default function ContactPage() {
  const { t, pick } = useLang()
  const { isAdult } = useAudience()
  useTitle(t('ติดต่อเรา', 'Contact us'))
  const [placeId, setPlaceId] = useState<string>(BRANCHES[0].id)
  const place = BRANCHES.find((p) => p.id === placeId)!
  const newWindow = t('(เปิดหน้าต่างใหม่)', '(opens in a new window)')

  const channels = [
    { href: SITE.lineUrl, icon: <LineIcon />, name: 'LINE OA', handle: SITE.lineId, note: t('ตอบเร็วที่สุด', 'Fastest reply'), external: true, main: true },
    { href: SITE.facebook.url, icon: <FacebookIcon />, name: 'Facebook', handle: SITE.facebook.handle, note: t('ข่าวและเรื่องเล่า', 'News and stories'), external: true },
    { href: SITE.instagram.url, icon: <InstagramIcon />, name: 'Instagram', handle: '@' + SITE.instagram.handle, note: t('ภาพจากโรงหมักและทุ่งนา', 'From the brewhouse and the fields'), external: true },
    { href: SITE.phoneHref, icon: <Phone aria-hidden="true" />, name: t('โทร', 'Phone'), handle: SITE.phone, note: t('จันทร์ถึงศุกร์ 09:00–17:00', 'Mon–Fri 09:00–17:00') },
    { href: `mailto:${SITE.email}`, icon: <Mail aria-hidden="true" />, name: t('อีเมล', 'Email'), handle: SITE.email, note: t('เอกสารและใบเสนอราคา', 'Documents and quotations') },
  ]

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ol className="crumbs">
            <li>
              <Link to="/">{t('หน้าแรก', 'Home')}</Link>
            </li>
            <li aria-current="page">{t('ติดต่อเรา', 'Contact')}</li>
          </ol>
          <h1>{t('ติดต่อเรา', 'Contact us')}</h1>
          <p className="lede">
            {t(
              'ถามเรื่องสินค้า จัดเลี้ยง พาร์ทเนอร์ หรือแค่อยากเล่าเรื่องอีสานให้ฟัง ทักมาได้ทุกช่องทาง',
              'Questions about our products, catering or partnerships, or just an Isan story to share: reach us any way you like.',
            )}
          </p>
        </div>
      </header>
      <KhitBand motifs={['flower', 'grain', 'flower', 'heart']} cell={4} />

      <section className="band band--tight" aria-labelledby="channels">
        <div className="wrap">
          <h2 id="channels" className="sr-only">
            {t('ช่องทางติดต่อ', 'Ways to reach us')}
          </h2>
          <ul className="channels">
            {channels.map((c) => (
              <li key={c.name} className={c.main ? 'channel channel--main' : 'channel'}>
                <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <span className="channel__icon">{c.icon}</span>
                  <span className="channel__name">{c.name}</span>
                  <span className="channel__handle">{c.handle}</span>
                  <span className="channel__note">{c.note}</span>
                  {c.external && <span className="sr-only"> {newWindow}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band--rice" aria-labelledby="places">
        <div className="wrap">
          <div className="band__head">
            <h2 id="places">{t('ที่อยู่และเวลาทำการ', 'Addresses and opening hours')}</h2>
            <div className="chips" role="tablist" aria-label={t('สถานที่', 'Places')}>
              {BRANCHES.map((p) => (
                <button
                  key={p.id}
                  id={`place-tab-${p.id}`}
                  type="button"
                  role="tab"
                  className="chip"
                  aria-selected={p.id === placeId}
                  aria-controls="place-panel"
                  tabIndex={p.id === placeId ? 0 : -1}
                  onClick={() => setPlaceId(p.id)}
                  onKeyDown={(e) => {
                    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
                    const i = BRANCHES.findIndex((x) => x.id === placeId)
                    const next = BRANCHES[(i + (e.key === 'ArrowRight' ? 1 : -1) + BRANCHES.length) % BRANCHES.length]
                    setPlaceId(next.id)
                    document.getElementById(`place-tab-${next.id}`)?.focus()
                  }}
                >
                  {pick(p.name)}
                </button>
              ))}
            </div>
          </div>
          <div id="place-panel" role="tabpanel" aria-labelledby={`place-tab-${place.id}`} className="place">
            <div className="place__info">
              <h3>{pick(place.name)}</h3>
              <p className="place__row">
                <MapPin aria-hidden="true" />
                <span>{pick(place.address)}</span>
              </p>
              <div className="place__row">
                <Clock aria-hidden="true" />
                <table className="hours">
                  <caption className="sr-only">{t(`เวลาทำการ${place.name.th}`, `Opening hours: ${place.name.en}`)}</caption>
                  <tbody>
                    {place.hours.map(([d, h]) => (
                      <tr key={d.en}>
                        <th scope="row">{pick(d)}</th>
                        <td>{pick(h)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {isAdult && place.satoHours && <p className="place__fine">{pick(place.satoHours)}</p>}
              <p className="place__note">{pick(place.note)}</p>
              <p>
                <Link to="/locations" className="btn btn--ghost btn--small">
                  {t('ดูสาขาและจุดจำหน่ายทั้งหมด', 'All branches and points of sale')}
                </Link>
              </p>
            </div>
            <MapFrame query={place.mapQuery} name={pick(place.name)} />
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="msg">
        <div className="wrap form-wrap">
          <div className="form-panel">
            <h2 id="msg">{t('ส่งข้อความถึงทีม', 'Send us a message')}</h2>
            <p>{t('เราจะพยายามตอบกลับภายใน 1 วันทำการ', 'We aim to reply within one working day.')}</p>
            <MockForm
              kind="contact"
              idPrefix="con"
              purpose={t('เพื่อตอบคำถามของคุณ', 'to answer your question')}
              sendLabel={t('ส่งข้อความ', 'Send message')}
              doneTitle={t('ส่งข้อความแล้ว', 'Message sent')}
              doneText={t('ทีมงานจะตอบกลับภายใน 1 วันทำการ', 'We will reply within one working day.')}
              rows={[
                [
                  { name: 'name', label: t('ชื่อ', 'Name'), required: true, autoComplete: 'name' },
                  { name: 'company', label: t('บริษัทหรือสังกัด', 'Company or organisation'), autoComplete: 'organization' },
                ],
                [
                  { name: 'phone', label: t('เบอร์โทร', 'Phone'), type: 'tel', autoComplete: 'tel', inputMode: 'tel' },
                  { name: 'email', label: t('อีเมล', 'Email'), type: 'email', required: true, autoComplete: 'email' },
                ],
                [
                  {
                    name: 'topic',
                    label: t('หัวข้อ', 'Topic'),
                    type: 'select',
                    required: true,
                    options: t(
                      ['สอบถามสินค้า', 'สั่งซื้อสำหรับธุรกิจ', 'จัดเลี้ยง', 'พาร์ทเนอร์และตัวแทนจำหน่าย', 'เยี่ยมชมโรงหมัก', 'สื่อมวลชน', 'อื่น ๆ'],
                      ['Products', 'Business orders', 'Catering', 'Partners and distribution', 'Visiting the brewhouse', 'Press', 'Something else'],
                    ),
                  },
                ],
                [{ name: 'message', label: t('ข้อความ', 'Message'), type: 'textarea', required: true }],
              ]}
            />
          </div>
        </div>
      </section>
    </>
  )
}
