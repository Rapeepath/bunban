import { MapPin } from 'lucide-react'
import { useParams } from 'react-router'
import { OutLink } from '../components/OutLink'
import { ProductVisual } from '../components/Packshot'
import { Photo } from '../components/Photo'
import { ProductCard } from '../components/ProductCard'
import { Restricted } from '../components/Restricted'
import { Share } from '../components/Share'
import { LineIcon } from '../components/SocialIcons'
import { Warning } from '../components/Warning'
import { dishes } from '../data/dishes'
import { BUY_CHANNELS } from '../data/locations'
import { kindLabel, productBySlug } from '../data/products'
import { SITE } from '../data/site'
import { useAudience } from '../lib/audience'
import { visibleProducts } from '../lib/catalog'
import { Link, useLang } from '../lib/i18n'
import type { MotifName } from '../lib/khit'
import { photo } from '../lib/photos'
import { tie } from '../lib/tie'
import type { Bi, ProductKind } from '../lib/types'
import { useTitle } from '../lib/useTitle'
import NotFoundPage from './NotFoundPage'
import './ProductPage.css'

const MOTIF_NAME: Record<MotifName, Bi> = {
  diamond: { th: 'ลายข้าวหลามตัด', en: 'Diamond motif' },
  flower: { th: 'ลายดอกแก้ว', en: 'Dok kaeo (flower) motif' },
  heart: { th: 'ลายหัวใจ', en: 'Heart motif' },
  zigzag: { th: 'ลายนาค', en: 'Naga (serpent) motif' },
  hook: { th: 'ลายขอ', en: 'Hook motif' },
  grain: { th: 'ลายเมล็ดข้าว', en: 'Rice-grain motif' },
}

const PROFILE: { key: 'sweet' | 'sour' | 'fizz' | 'body'; label: Bi }[] = [
  { key: 'sweet', label: { th: 'หวาน', en: 'Sweet' } },
  { key: 'sour', label: { th: 'เปรี้ยว', en: 'Sour' } },
  { key: 'fizz', label: { th: 'ซ่า', en: 'Fizz' } },
  { key: 'body', label: { th: 'เนื้อสัมผัสหนัก', en: 'Body' } },
]

/** Heading over the other products of the same kind */
const RELATED_EN: Record<ProductKind, string> = {
  sato: 'Other sato',
  soft: 'More from Thung Hom',
  merch: 'More merchandise',
}

/** Five woven squares, filled up to the level: describes the drink, doesn't rate it */
function Level({ value, label }: { value: number; label: string }) {
  const { t } = useLang()
  return (
    <div className="level">
      <span className="level__label">{label}</span>
      <span className="level__cells" role="img" aria-label={t(`${label} ระดับ ${value} จาก 5`, `${label}: ${value} out of 5`)}>
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={i < value ? 'level__cell level__cell--on' : 'level__cell'} />
        ))}
      </span>
    </div>
  )
}

export default function ProductPage() {
  const { slug = '' } = useParams()
  const { audience, isAdult } = useAudience()
  const { lang, t, pick } = useLang()
  const product = productBySlug(slug, lang)
  useTitle(
    product && (!product.alcohol || isAdult)
      ? product.name
      : product
        ? t('สำหรับผู้มีอายุ 20 ปีขึ้นไป', 'For people aged 20 and over')
        : t('ไม่พบหน้านี้', 'Page not found'),
  )

  if (!product) return <NotFoundPage />
  if (product.alcohol && !isAdult) return <Restricted />

  const p = product
  const thaiName = productBySlug(slug, 'th')!.name
  // Under the name: the romanised name on Thai pages, the Thai name on English ones (once it has an English name)
  const subName = lang === 'en' && p.name !== thaiName ? { text: thaiName, lang: 'th' } : { text: p.roman, lang: 'en' }
  const tables = dishes(lang).filter((d) => p.pairs.includes(d.id))
  const related = visibleProducts(audience, lang)
    .filter((x) => x.kind === p.kind && x.slug !== p.slug)
    .slice(0, 4)
  const showsSwatch = p.alcohol && !SITE.showAlcoholPackshots
  const kind = kindLabel(p.kind, lang)
  const storyPhoto = p.ingredientPhoto ? photo(p.ingredientPhoto, lang) : undefined
  const channels = p.alcohol ? [] : BUY_CHANNELS.filter((c) => (c.sells as ProductKind[]).includes(p.kind))

  return (
    <>
      <div className={`product product--${p.kind}`}>
        <div className="wrap">
          <ol className="crumbs">
            <li>
              <Link to="/">{t('หน้าแรก', 'Home')}</Link>
            </li>
            <li>
              <Link to={`/products?kind=${p.kind}`}>{kind}</Link>
            </li>
            <li aria-current="page">{p.name}</li>
          </ol>
          <div className="product__grid">
            <figure className="product__stage">
              <ProductVisual product={p} className="product__visual" />
              {showsSwatch ? (
                <figcaption>
                  {t(
                    `${MOTIF_NAME[p.weave.motif].th} ลายประจำตัวของ${p.name} แสดงแทนภาพขวดตามกฎหมายควบคุมเครื่องดื่มแอลกอฮอล์`,
                    `${MOTIF_NAME[p.weave.motif].en}: the woven signature of ${p.name}, shown in place of the bottle as Thai alcohol law requires.`,
                  )}
                </figcaption>
              ) : (
                <figcaption>{t('ภาพวาดประกอบ', 'Illustration')}</figcaption>
              )}
            </figure>

            <div className="product__info">
              {p.alcohol && <Warning index={p.slug.length} />}
              <p className={`kind kind--${p.kind}`}>{kind}</p>
              <h1>{p.name}</h1>
              <p className="product__roman" lang={subName.lang}>
                {subName.text}
              </p>
              <p className="product__summary">{tie(p.summary)}</p>

              <dl className="facts">
                {p.facts.map((f) => (
                  <div key={f.label} className="facts__row">
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>

              {p.ingredients.length > 0 && (
                <section className="product__block" aria-labelledby="ing">
                  <h2 id="ing">{t('ส่วนผสม', 'Ingredients')}</h2>
                  <ul className="ingredients">
                    {p.ingredients.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </section>
              )}

              {p.profile && (
                <section className="product__block" aria-labelledby="profile">
                  <h2 id="profile">{t('รสและเนื้อสัมผัส', 'Taste and texture')}</h2>
                  <div className="levels">
                    {PROFILE.map((x) => (
                      <Level key={x.key} label={pick(x.label)} value={p.profile![x.key]} />
                    ))}
                  </div>
                </section>
              )}

              {p.serve && (
                <section className="product__block" aria-labelledby="serve">
                  <h2 id="serve">{p.alcohol ? t('การเก็บรักษา', 'Storage') : t('วิธีเสิร์ฟ', 'How to serve')}</h2>
                  <p>{p.serve}</p>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="band band--rice product-story" aria-labelledby="story">
        <div className="wrap product-story__grid">
          <div className="prose">
            <h2 id="story">{p.alcohol ? t('ทำมาจากอะไร ทำอย่างไร', 'What it is made from, and how') : t('เรื่องของขวดนี้', 'The story behind it')}</h2>
            {p.story.map((s, i) => (
              <p key={i}>{tie(s)}</p>
            ))}
            {p.ingredientPhoto && storyPhoto && (
              <figure className="product-story__photo">
                <Photo slug={p.ingredientPhoto} alt="" />
                <figcaption>{storyPhoto.alt}</figcaption>
              </figure>
            )}
          </div>
          {tables.length > 0 && (
            <div className="product-pairs">
              <h2>{t('อยู่บนโต๊ะเดียวกับ', 'On the same table as')}</h2>
              <ul>
                {tables.map((d) => {
                  const why = d.pairs.find((x) => x.product === p.slug)?.why
                  return (
                    <li key={d.id}>
                      <Link to={`/pairing?dish=${d.id}`}>{d.name}</Link>
                      {why && <p>{why}</p>}
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="band band--tight" aria-labelledby="buy">
        <div className="wrap product-next">
          {p.alcohol ? (
            // Sato (UC08): facts only. No price, no online shop, no share button.
            <div className="product-next__copy">
              <h2 id="buy">{t('จุดจำหน่าย', 'Where it is sold')}</h2>
              <p>
                {t(
                  'สาโทจำหน่ายเฉพาะที่หน้าร้านที่มีใบอนุญาตขายสุรา คือสาขาของเราและจุดจำหน่ายในแต่ละพื้นที่ ไม่จำหน่ายทางออนไลน์ และไม่จำหน่ายให้ผู้มีอายุต่ำกว่า 20 ปี',
                  'Sato is sold only over the counter at licensed shops: our own branches and points of sale in each area. It is not sold online, and never to anyone under 20.',
                )}
              </p>
              <Link to="/locations?kind=sato" className="btn btn--ghost">
                {t('ดูสาขาและจุดจำหน่าย', 'See branches and points of sale')}
              </Link>
            </div>
          ) : (
            <>
              <div className="product-next__copy">
                <h2 id="buy">{t('ช่องทางซื้อ', 'Where to buy')}</h2>
                <p>
                  {p.kind === 'merch'
                    ? t('สั่งออนไลน์ได้ตามช่องทางด้านล่าง ถามไซซ์และสีได้ทาง LINE OA', 'Order online through any of these. Ask about sizes and colours on LINE.')
                    : t('สั่งออนไลน์ได้ตามช่องทางด้านล่าง หรือแวะซื้อที่หน้าร้านใกล้บ้าน', 'Order online through any of these, or pick some up at a shop near you.')}
                </p>
                {channels.length > 0 && (
                  <ul className="product-buy">
                    {channels.map((c) => (
                      <li key={c.id}>
                        <OutLink href={c.url} track={{ kind: 'buy', id: c.id }} className={c.id === 'line' ? 'btn btn--line' : 'btn btn--ghost'}>
                          {c.id === 'line' && <LineIcon />}
                          {c.name}
                        </OutLink>
                        <span className="product-buy__note">{pick(c.note)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <Link to={`/locations?kind=${p.kind}`} className="product-next__shops">
                  <MapPin aria-hidden="true" />
                  {t('ดูหน้าร้านและจุดจำหน่าย', 'Find a shop near you')}
                </Link>
              </div>
              <Share title={p.name} path={`/products/${p.slug}`} />
            </>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="band" aria-labelledby="related">
          <div className="wrap">
            <h2 id="related" className="related__title">
              {t(`${kindLabel(p.kind, 'th')}ตัวอื่น`, RELATED_EN[p.kind])}
            </h2>
            <ul className="product-grid">
              {related.map((r) => (
                <li key={r.slug}>
                  <ProductCard product={r} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
