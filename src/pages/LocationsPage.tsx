import { useSearchParams } from 'react-router'
import { Clock, MapPin, Phone } from 'lucide-react'
import { KhitBand } from '../components/Khit'
import { mapsUrl } from '../components/MapFrame'
import { OutLink } from '../components/OutLink'
import { Warning } from '../components/Warning'
import { BRANCHES, BUY_CHANNELS, OUTLET_TYPE, OUTLETS, REGIONS } from '../data/locations'
import { kindLabel } from '../data/products'
import { SITE } from '../data/site'
import { useAudience } from '../lib/audience'
import { Link, useLang } from '../lib/i18n'
import type { Branch, ProductKind, Region } from '../lib/types'
import { useTitle } from '../lib/useTitle'
import './InfoPages.css'

const BRANCH_KIND: Record<Branch['kind'], { th: string; en: string }> = {
  shop: { th: 'หน้าร้าน', en: 'Shop' },
  workshop: { th: 'โรงหมักและห้องเรียน', en: 'Brewhouse and classroom' },
  office: { th: 'สำนักงาน', en: 'Office' },
}

/** What a place sells, as the visitor may see it: minors never see the sato listed */
function Sells({ kinds, inline = false }: { kinds: ProductKind[]; inline?: boolean }) {
  const { lang, t } = useLang()
  if (kinds.length === 0) return <p className="sells sells--none">{t('ไม่มีหน้าร้าน', 'No shop here')}</p>
  const name = (k: ProductKind) => (k === 'soft' ? t(SITE.softBrand, SITE.softBrandEn) : kindLabel(k, lang))
  if (inline)
    return (
      <span className="sells">
        {kinds.map((k) => (
          <span key={k} className={`kind kind--${k}`}>
            {name(k)}
          </span>
        ))}
      </span>
    )
  return (
    <ul className="sells" aria-label={t('มีขาย', 'Sells')}>
      {kinds.map((k) => (
        <li key={k} className={`kind kind--${k}`}>
          {name(k)}
        </li>
      ))}
    </ul>
  )
}

/**
 * Branches, points of sale (UC06) and the online shops for the alcohol-free line and merch (UC08).
 * `?kind=` and `?region=` filter the points of sale, so product pages can link straight to "where to buy this".
 */
export default function LocationsPage() {
  const { isAdult } = useAudience()
  const { lang, t, pick } = useLang()
  const [params, setParams] = useSearchParams()
  useTitle(t('สาขาและจุดจำหน่าย', 'Branches and where to buy'))

  const allowed = (k: ProductKind) => isAdult || k !== 'sato'
  const kinds: ProductKind[] = (['sato', 'soft', 'merch'] as const).filter(allowed)
  const askedKind = params.get('kind') as ProductKind | null
  const kind = askedKind && kinds.includes(askedKind) ? askedKind : null
  const askedRegion = params.get('region') as Region | null
  const region = REGIONS.some((r) => r.id === askedRegion) ? askedRegion : null

  const outlets = OUTLETS.map((o) => ({ ...o, sells: o.sells.filter(allowed) })).filter((o) => o.sells.length > 0)
  const regions = REGIONS.filter((r) => outlets.some((o) => o.region === r.id))
  const shown = outlets.filter((o) => (!kind || o.sells.includes(kind)) && (!region || o.region === region))
  const branches = BRANCHES.map((b) => ({ ...b, sells: b.sells.filter(allowed) }))
  const online = BUY_CHANNELS.filter((c) => !kind || kind === 'sato' || c.sells.includes(kind))

  function update(next: { kind?: ProductKind | null; region?: Region | null }) {
    const p = new URLSearchParams(params)
    if (next.kind !== undefined) (next.kind ? p.set('kind', next.kind) : p.delete('kind'))
    if (next.region !== undefined) (next.region ? p.set('region', next.region) : p.delete('region'))
    setParams(p, { replace: true, preventScrollReset: true })
  }

  const kindName = (k: ProductKind) => (k === 'soft' ? t(SITE.softBrand, SITE.softBrandEn) : kindLabel(k, lang))

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ol className="crumbs">
            <li>
              <Link to="/">{t('หน้าแรก', 'Home')}</Link>
            </li>
            <li aria-current="page">{t('สาขาและจุดจำหน่าย', 'Where to buy')}</li>
          </ol>
          <h1>{t('สาขาและจุดจำหน่าย', 'Branches and where to buy')}</h1>
          <p className="lede">
            {isAdult
              ? t(
                  'หน้าร้านของเรา ร้านที่มีสินค้าของเราวางขาย และร้านออนไลน์สำหรับเครื่องดื่มทุ่งหอมและของที่ระลึก',
                  'Our own shops, the places that stock our products, and online shops for Thung Hom drinks and merchandise.',
                )
              : t(
                  'หน้าร้านของเรา ร้านที่มีเครื่องดื่มทุ่งหอมและของที่ระลึกวางขาย และร้านออนไลน์',
                  'Our own shops, the places that stock Thung Hom drinks and merchandise, and our online shops.',
                )}
          </p>
        </div>
      </header>
      <KhitBand motifs={['diamond', 'grain', 'hook', 'grain']} cell={4} />

      <section className="band" aria-labelledby="branches">
        <div className="wrap">
          <div className="band__head">
            <h2 id="branches">{t('สาขาของเรา', 'Our branches')}</h2>
            <p>{t('ทุกแห่งอยู่ในจังหวัดขอนแก่น', 'All in Khon Kaen province.')}</p>
          </div>
          <ul className="branches">
            {branches.map((b) => (
              <li key={b.id} className={`branch branch--${b.kind}`}>
                <p className="branch__kind">{pick(BRANCH_KIND[b.kind])}</p>
                <h3>{pick(b.name)}</h3>
                <p className="place__row">
                  <MapPin aria-hidden="true" />
                  <span>{pick(b.address)}</span>
                </p>
                <div className="place__row">
                  <Clock aria-hidden="true" />
                  <table className="hours">
                    <caption className="sr-only">{t(`เวลาทำการ${b.name.th}`, `Opening hours: ${b.name.en}`)}</caption>
                    <tbody>
                      {b.hours.map(([d, h]) => (
                        <tr key={d.en}>
                          <th scope="row">{pick(d)}</th>
                          <td>{pick(h)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {isAdult && b.satoHours && <p className="place__fine">{pick(b.satoHours)}</p>}
                <p className="place__row">
                  <Phone aria-hidden="true" />
                  <a href={`tel:${b.phone.replace(/-/g, '')}`}>{b.phone}</a>
                </p>
                <Sells kinds={b.sells} />
                <p className="branch__note">{pick(b.note)}</p>
                <OutLink href={mapsUrl(b.mapQuery)} className="btn btn--ghost btn--small branch__map">
                  <MapPin aria-hidden="true" /> {t('เปิดแผนที่', 'Open map')}
                </OutLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="outlets" className="band band--rice" aria-labelledby="outlets-title">
        <div className="wrap">
          <div className="band__head">
            <h2 id="outlets-title">{t('จุดจำหน่าย', 'Points of sale')}</h2>
            <p>{t('ร้านอาหาร ร้านของฝาก และโรงแรมที่มีสินค้าของเรา', 'Restaurants, souvenir shops and hotels that stock our products.')}</p>
          </div>
          <p className="notice notice--warn directory__sample">
            {t(
              'ตอนนี้ยังไม่มีจุดจำหน่ายที่แต่งตั้งแล้ว รายการด้านล่างเป็นตัวอย่างการแสดงผลเท่านั้น',
              'No points of sale have been appointed yet. The list below only shows how it will look.',
            )}
          </p>
          {isAdult && (
            <div className="locations__sato">
              <p>
                {t(
                  'สาโทซื้อได้เฉพาะที่หน้าร้านซึ่งมีใบอนุญาตจำหน่ายสุรา ในเวลาที่กฎหมายอนุญาต ร้านจะขอดูบัตรประชาชน และไม่จำหน่ายทางออนไลน์',
                  'Sato is sold only over the counter at licensed shops, during the hours the law allows. Shops will ask for ID. It is never sold online.',
                )}
              </p>
              <Warning index={1} compact />
            </div>
          )}
          <div className="locations__filters">
            <div className="chips" role="group" aria-label={t('สินค้า', 'Product')}>
              <button type="button" className="chip" aria-pressed={!kind} onClick={() => update({ kind: null })}>
                {t('ทุกสินค้า', 'All products')}
              </button>
              {kinds.map((k) => (
                <button key={k} type="button" className="chip" aria-pressed={kind === k} onClick={() => update({ kind: k })}>
                  {kindName(k)}
                </button>
              ))}
            </div>
            <div className="chips" role="group" aria-label={t('ภูมิภาค', 'Region')}>
              <button type="button" className="chip" aria-pressed={!region} onClick={() => update({ region: null })}>
                {t('ทุกภาค', 'All regions')}
              </button>
              {regions.map((r) => (
                <button key={r.id} type="button" className="chip" aria-pressed={region === r.id} onClick={() => update({ region: r.id })}>
                  {pick(r.name)}
                </button>
              ))}
            </div>
          </div>
          <p className="locations__count" aria-live="polite">
            {t(`${shown.length} แห่ง`, `${shown.length} ${shown.length === 1 ? 'place' : 'places'}`)}
          </p>
          {shown.length > 0 ? (
            <ul className="directory">
              {shown.map((o) => (
                <li key={o.id} className="dist">
                  {o.sample && <span className="dist__sample">{t('ตัวอย่าง', 'Sample')}</span>}
                  <h3>{pick(o.name)}</h3>
                  <p className="dist__area">
                    {pick(OUTLET_TYPE[o.type])} · {pick(o.province)}
                  </p>
                  <p>{pick(o.address)}</p>
                  <Sells kinds={o.sells} />
                  <OutLink href={mapsUrl(o.mapQuery)} className="dist__link">
                    {t('เปิดแผนที่', 'Open map')}
                  </OutLink>
                </li>
              ))}
            </ul>
          ) : (
            <div className="directory__empty">
              <h3>{t('ยังไม่มีจุดจำหน่ายที่ตรงกับตัวเลือกนี้', 'No points of sale match yet')}</h3>
              <p>
                {t(
                  'ลองเลือกภาคหรือสินค้าอื่น หรือถ้าคุณมีร้านในพื้นที่นี้ สมัครเป็นพาร์ทเนอร์ได้เลย',
                  'Try another region or product. If you run a shop there, you could become a partner.',
                )}
              </p>
              <Link to="/partners#apply" className="btn btn--primary btn--small">
                {t('สมัครเป็นพาร์ทเนอร์', 'Become a partner')}
              </Link>
            </div>
          )}
        </div>
      </section>

      <section id="online" className="band" aria-labelledby="online-title">
        <div className="wrap">
          <div className="band__head">
            <h2 id="online-title">{t('ซื้อออนไลน์', 'Buy online')}</h2>
            <p>
              {isAdult
                ? t('เฉพาะเครื่องดื่มทุ่งหอมและของที่ระลึก สาโทไม่จำหน่ายทางออนไลน์ตามกฎหมาย', 'Thung Hom drinks and merchandise only. By law, sato is not sold online.')
                : t('เครื่องดื่มทุ่งหอมและของที่ระลึก', 'Thung Hom drinks and merchandise.')}
            </p>
          </div>
          <ul className="buy-channels">
            {online.map((c) => (
              <li key={c.id}>
                <OutLink href={c.url} track={{ kind: 'buy', id: c.id }} className={c.id === 'line' ? 'buy-channel buy-channel--line' : 'buy-channel'}>
                  <span className="buy-channel__name">{c.name}</span>
                  <span className="buy-channel__note">{pick(c.note)}</span>
                  <Sells kinds={c.sells} inline />
                </OutLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
