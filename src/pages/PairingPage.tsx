import { useSearchParams } from 'react-router'
import { KhitMotif } from '../components/Khit'
import { ProductVisual } from '../components/Packshot'
import { Photo } from '../components/Photo'
import { Warning } from '../components/Warning'
import { dishes, principles } from '../data/dishes'
import { productBySlug } from '../data/products'
import { useAudience } from '../lib/audience'
import { Link, useLang } from '../lib/i18n'
import type { MotifName } from '../lib/khit'
import type { Product } from '../lib/types'
import { useTitle } from '../lib/useTitle'
import './PairingPage.css'

const PRINCIPLE_MOTIFS: MotifName[] = ['heart', 'zigzag', 'flower', 'grain']

function ProfileMeter({ label, value }: { label: string; value: number }) {
  const { t } = useLang()
  return (
    <span className="pair-meter" aria-label={t(`${label} ${value} จาก 5`, `${label} ${value} out of 5`)}>
      <span className="pair-meter__label">{label}</span>
      <span className="pair-meter__dots" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={n <= value ? 'pair-meter__dot pair-meter__dot--on' : 'pair-meter__dot'} />
        ))}
      </span>
    </span>
  )
}

function MatchedDrink({ product, why }: { product: Product; why: string }) {
  const { t } = useLang()
  return (
    <li className="pair-item">
      <span className={product.alcohol ? 'pair-item__visual pair-item__visual--sato' : 'pair-item__visual pair-item__visual--soft'}>
        <ProductVisual product={product} />
      </span>
      <div className="pair-item__body">
        <div className="pair-item__top">
          <h4 className="pair-item__name">{product.name}</h4>
          <span className={product.alcohol ? 'pair-badge pair-badge--sato' : 'pair-badge pair-badge--soft'}>
            {product.alcohol ? t(`แอลกอฮอล์ ${product.abv}%`, `ABV ${product.abv}%`) : t('ไม่มีแอลกอฮอล์ 0%', 'Alcohol-free 0%')}
          </span>
        </div>
        <p className="pair-item__style">
          {product.style}
          {product.volumeMl ? t(` · ${product.volumeMl} มล.`, ` · ${product.volumeMl} ml`) : ''}
        </p>
        <p className="pair-item__why">{why}</p>
        {product.profile && (
          <div className="pair-meters">
            <ProfileMeter label={t('หวาน', 'Sweet')} value={product.profile.sweet} />
            <ProfileMeter label={t('เปรี้ยว', 'Sour')} value={product.profile.sour} />
            <ProfileMeter label={t('ซ่า', 'Fizz')} value={product.profile.fizz} />
            <ProfileMeter label={t('บอดี้', 'Body')} value={product.profile.body} />
          </div>
        )}
      </div>
    </li>
  )
}

export default function PairingPage() {
  const { isAdult } = useAudience()
  const { lang, t } = useLang()
  const [params, setParams] = useSearchParams()
  useTitle(t('จับคู่เครื่องดื่ม', 'Drink Pairing'))

  const list = dishes(lang)
  const dish = list.find((d) => d.id === params.get('dish')) ?? list[0]
  const pairs = dish.pairs
    .map((x) => ({ ...x, p: productBySlug(x.product, lang)! }))
    .filter((x) => x.p && (isAdult || !x.p.alcohol))
  const soft = pairs.filter((x) => !x.p.alcohol)
  const sato = pairs.filter((x) => x.p.alcohol)

  function choose(id: string) {
    setParams({ dish: id }, { replace: true, preventScrollReset: true })
  }

  return (
    <section className="view">
      <div className="container">
        <header className="page-intro">
          <h1 className="view-heading" id="pairing-title" tabIndex={-1}>
            {t('จับคู่เครื่องดื่ม', 'Drink pairing')}
          </h1>
          <p className="lead">
            {t(
              'เลือกกับข้าวอีสานหนึ่งจาน แล้วดูว่าเครื่องดื่มตัวไหนเข้ากัน และเข้ากันเพราะอะไร',
              'Pick an Isan dish to see which drinks pair with it and why.',
            )}
          </p>
        </header>

        <div className="product-toolbar">
          <p className="age-status" role="status" aria-live="polite">
            {isAdult
              ? t('แสดงผลการจับคู่ครบทั้งเครื่องดื่มไม่มีแอลกอฮอล์และสาโทสำหรับอายุ 20 ปีขึ้นไป', 'Showing both alcohol-free drinks and sato pairings for visitors aged 20+')
              : t('แสดงเฉพาะเครื่องดื่มไม่มีแอลกอฮอล์สำหรับผู้มีอายุต่ำกว่า 20 ปี', 'Showing alcohol-free drink pairings only for visitors under 20')}
          </p>
        </div>

        <section className="section" aria-labelledby="pairing-rules-title">
          <div className="section-head">
            <h2 id="pairing-rules-title">{t('หลักการจับคู่', 'Pairing principles')}</h2>
            <p>{t('สี่หลักรสชาติที่ใช้เลือกเครื่องดื่มให้รับกับสำรับอีสานแต่ละจาน', 'Four flavor principles guiding how we match drinks to Isan dishes.')}</p>
          </div>
          <ul className="principles">
            {principles(lang).map((r, i) => (
              <li key={r.title}>
                <KhitMotif name={PRINCIPLE_MOTIFS[i]} size={28} color="var(--pink-ink)" />
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="section section--soft pairing" aria-labelledby="pick-title">
          <div className="section-head">
            <h2 id="pick-title">{t('เลือกกับข้าว', 'Pick a dish')}</h2>
            <p>{t('กดเลือกจานที่ต้องการเพื่อดูเครื่องดื่มที่จับคู่เข้ากันทันที', 'Select any dish below to view matching drinks immediately.')}</p>
          </div>

          <fieldset className="dish-picker">
            <legend className="sr-only">{t('กับข้าว', 'Dishes')}</legend>
            {list.map((d) => (
              <label key={d.id} className={d.id === dish.id ? 'dish-tile dish-tile--on' : 'dish-tile'}>
                <input type="radio" name="dish" value={d.id} checked={d.id === dish.id} onChange={() => choose(d.id)} />
                <Photo slug={d.photo} alt="" className="dish-tile__img" />
                <span className="dish-tile__name">{d.name}</span>
              </label>
            ))}
          </fieldset>

          <div className="pair-result" aria-live="polite">
            <div className="pair-result__dish">
              <Photo slug={dish.photo} className="pair-result__img" />
              <h3>{dish.name}</h3>
              <ul className="taste">
                {dish.taste.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p>{dish.note}</p>
            </div>

            <div className="pair-result__drinks">
              <h3>{t('เครื่องดื่มไม่มีแอลกอฮอล์', 'Alcohol-free drinks')}</h3>
              <ul className="pair-list">
                {soft.map(({ p, why }) => (
                  <MatchedDrink key={p.slug} product={p} why={why} />
                ))}
              </ul>

              {isAdult && sato.length > 0 && (
                <>
                  <h3>{t('สาโท', 'Sato')}</h3>
                  <Warning index={1} compact />
                  <ul className="pair-list">
                    {sato.map(({ p, why }) => (
                      <MatchedDrink key={p.slug} product={p} why={why} />
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </section>

        <section className="section section--ruled">
          <div className="contact-close">
            <div>
              <h2>{t('อยากสอบถามเพิ่มเติมเรื่องเครื่องดื่มไหม', 'Want to ask more about our drinks?')}</h2>
              <p>{t('ดูหมวดผลิตภัณฑ์ทั้งหมด หรือฝากข้อความผ่านแบบฟอร์มติดต่อของเรา', 'Explore all product categories or send us a message.')}</p>
            </div>
            <div className="actions">
              <Link className="button button-on-dark" to="/contact/">
                {t('ติดต่อเรา', 'Contact us')}
              </Link>
              <Link className="button button-secondary" to="/products/">
                {t('ดูผลิตภัณฑ์', 'View products')}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </section>
  )
}
