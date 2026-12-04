import { useState } from 'react'
import { ArticleCard } from '../components/ArticleCard'
import { HeroLoom } from '../components/HeroLoom'
import { KhitBand } from '../components/Khit'
import { OutLink } from '../components/OutLink'
import { Photo } from '../components/Photo'
import { ProductCard } from '../components/ProductCard'
import { FacebookIcon, InstagramIcon, LineIcon } from '../components/SocialIcons'
import { Warning } from '../components/Warning'
import { dishes } from '../data/dishes'
import { productBySlug } from '../data/products'
import { SITE } from '../data/site'
import { useAudience } from '../lib/audience'
import { visibleArticles, visibleProducts } from '../lib/catalog'
import { Link, useLang } from '../lib/i18n'
import { tie } from '../lib/tie'
import { useTitle } from '../lib/useTitle'
import type { Bi, ProductKind } from '../lib/types'
import './HomePage.css'

const RANGE_TABS: { kind: ProductKind; label: Bi }[] = [
  { kind: 'sato', label: { th: 'สาโท', en: 'Sato' } },
  { kind: 'soft', label: { th: SITE.softBrand, en: SITE.softBrandEn } },
  { kind: 'merch', label: { th: 'ของที่ระลึก', en: 'Merchandise' } },
]

function Range() {
  const { audience, isAdult } = useAudience()
  const { lang, t, pick } = useLang()
  const tabs = RANGE_TABS.filter((x) => isAdult || x.kind !== 'sato')
  const [picked, setPicked] = useState<ProductKind | null>(null)
  const kind = picked && tabs.some((x) => x.kind === picked) ? picked : tabs[0].kind
  const items = visibleProducts(audience, lang).filter((p) => p.kind === kind)

  function onKey(e: React.KeyboardEvent, i: number) {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = tabs[(i + dir + tabs.length) % tabs.length]
    setPicked(next.kind)
    document.getElementById(`range-tab-${next.kind}`)?.focus()
  }

  return (
    <section className="band range" aria-labelledby="range-title">
      <div className="wrap">
        <div className="band__head">
          <h2 id="range-title">{t('เครื่องดื่มของเรา', 'Our drinks')}</h2>
          <div className="chips" role="tablist" aria-label={t('หมวดสินค้า', 'Product range')}>
            {tabs.map((x, i) => (
              <button
                key={x.kind}
                id={`range-tab-${x.kind}`}
                type="button"
                role="tab"
                className="chip"
                aria-selected={x.kind === kind}
                aria-controls="range-panel"
                tabIndex={x.kind === kind ? 0 : -1}
                onClick={() => setPicked(x.kind)}
                onKeyDown={(e) => onKey(e, i)}
              >
                {pick(x.label)}
              </button>
            ))}
          </div>
        </div>
        <div id="range-panel" role="tabpanel" aria-labelledby={`range-tab-${kind}`}>
          {kind === 'sato' && (
            <div className="range__note">
              <p>
                {t(
                  'ตามกฎหมายควบคุมเครื่องดื่มแอลกอฮอล์ เราแสดงสาโทแต่ละตัวด้วยลายขิดประจำตัวแทนภาพขวด และไม่แสดงราคาหรือช่องทางซื้อออนไลน์',
                  'Under Thai alcohol law, we show each sato by its own woven khit pattern instead of a picture of the bottle, and we show no prices or online shops.',
                )}
              </p>
              <Warning index={0} compact />
            </div>
          )}
          {kind === 'soft' && (
            <p className="range__note range__note--soft">
              {t(
                'ทุ่งหอม คือเครื่องดื่มไม่มีแอลกอฮอล์ จากข้าว ผลไม้ และสมุนไพรอีสาน',
                'Thung Hom is our alcohol-free line, made from Isan rice, fruit and herbs.',
              )}
            </p>
          )}
          <ul className="product-grid">
            {items.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
          <p className="range__more">
            <Link to={`/products?kind=${kind}`} className="btn btn--ghost">
              {t('ดูรายละเอียดทั้งหมด', 'See all the details')}
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}

function PairingTeaser() {
  const { isAdult } = useAudience()
  const { lang, t } = useLang()
  const shown = dishes(lang).slice(0, 4)
  return (
    <section className="band band--rice pair-teaser" aria-labelledby="pair-title">
      <div className="wrap">
        <div className="band__head">
          <h2 id="pair-title">{t('กินกับอะไรดี', 'What goes with what')}</h2>
          <p>
            {t(
              'กับข้าวอีสานรสจัด จับคู่กับเครื่องดื่มตามรส เผ็ดต้องพัก เปรี้ยวรับเปรี้ยว ฟองช่วยล้างมัน',
              'Bold Isan dishes, paired with drinks by flavour: heat needs a rest, sour meets sour, bubbles cut through fat.',
            )}
          </p>
        </div>
        <ul className="pair-teaser__grid">
          {shown.map((d) => {
            const first = d.pairs.map((x) => productBySlug(x.product, lang)).find((p) => p && (isAdult || !p.alcohol))
            return (
              <li key={d.id} className="pair-teaser__item">
                <Photo slug={d.photo} className="pair-teaser__img" />
                <h3>{d.name}</h3>
                {first && <p>{t(`คู่กับ ${first.name}`, `Paired with ${first.name}`)}</p>}
              </li>
            )
          })}
        </ul>
        <Link to="/pairing" className="btn btn--primary">
          {t('เลือกกับข้าวแล้วดูว่าคู่กับอะไร', 'Pick a dish and see what pairs with it')}
        </Link>
      </div>
    </section>
  )
}

export default function HomePage() {
  const { audience, isAdult } = useAudience()
  const { lang, t } = useLang()
  useTitle(null)
  const articles = visibleArticles(audience, lang).slice(0, 3)

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <h1 id="hero-title">
              <span>{t('อีสานบ้านเฮา', 'Stories from Isan,')}</span>
              <span>{t('เล่าต่อให้เสี่ยวฟัง', 'passed from friend to friend')}</span>
            </h1>
            <p className="lede">
              {tie(
                isAdult
                  ? t(
                      'เราทำสาโทจากข้าวเหนียว กข6 ของขอนแก่น ทำเครื่องดื่มทุ่งหอมที่ไม่มีแอลกอฮอล์ และเก็บเรื่องเล่าอีสานรุ่นใหม่ไว้ให้เพื่อนเล่าต่อ',
                      'We make sato from RD6 sticky rice grown in Khon Kaen, make Thung Hom drinks with no alcohol, and gather new Isan stories for friends to pass on.',
                    )
                  : t(
                      'เราทำเครื่องดื่มทุ่งหอมจากข้าว ผลไม้ และสมุนไพรอีสาน ทอลายขิดลงบนของที่ระลึก และเก็บเรื่องเล่าอีสานรุ่นใหม่ไว้ให้เพื่อนเล่าต่อ',
                      'We make Thung Hom drinks from Isan rice, fruit and herbs, weave khit patterns into our merchandise, and gather new Isan stories for friends to pass on.',
                    ),
              )}
            </p>
            <div className="btn-row">
              <Link to="/products" className="btn btn--turmeric">
                {t('ดูผลิตภัณฑ์', 'See our products')}
              </Link>
              <Link to="/story" className="btn btn--ghost">
                {t('เรื่องของเรา', 'Our story')}
              </Link>
            </div>
          </div>
          <div className="hero__art">
            <HeroLoom />
          </div>
        </div>
        <KhitBand motifs={['diamond', 'flower', 'zigzag', 'flower']} cell={6} weave ground="var(--indigo-950)" />
      </section>

      <Range />

      <section className="band story-band" aria-labelledby="story-title">
        <div className="wrap story-band__grid">
          <div className="story-band__copy">
            <h2 id="story-title">{t('ผูกเสี่ยว แล้วเล่าต่อ', 'Tie the thread, pass it on')}</h2>
            <p>
              {t(
                'คนอีสานมีประเพณีผูกเสี่ยว เพื่อนสองคนผูกข้อมือให้กันด้วยฝ้ายเส้นเดียว แล้วนับกันเป็นเพื่อนตายไปทั้งชีวิต เราอยากให้ทุกอย่างที่เราทำเป็นแบบนั้น คือเป็นเรื่องที่เพื่อนเล่าให้เพื่อนฟัง ไม่ใช่โฆษณาที่ตะโกนใส่กัน',
                'In Isan there is a custom called phuk siao. Two friends tie a single cotton thread round each other’s wrist, and from then on they are friends for life. We want everything we make to be like that: something a friend tells a friend, not an advert shouted at you.',
              )}
            </p>
            <p>
              {t(
                'อีสานรุ่นใหม่สำหรับเรา คือข้าวเหนียวเดิม ลายผ้าเดิม แต่เล่าด้วยภาษาของคนรุ่นเรา',
                'To us, new Isan means the same sticky rice and the same woven patterns, told in our own generation’s words.',
              )}
            </p>
            <Link to="/story" className="btn btn--primary">
              {t('อ่านเรื่องของเรา', 'Read our story')}
            </Link>
          </div>
          <div className="mosaic">
            <Photo slug="isan-ricefield" className="mosaic__a" />
            <Photo slug="khaen" className="mosaic__b" />
            <Photo slug="indigo-cloth" className="mosaic__c" />
            <Photo slug="sticky-rice" className="mosaic__d" />
          </div>
        </div>
      </section>

      <PairingTeaser />

      <section className="band" aria-labelledby="articles-title">
        <div className="wrap">
          <div className="band__head">
            <h2 id="articles-title">{t('บทความล่าสุด', 'Latest articles')}</h2>
            <Link to="/articles" className="btn btn--ghost btn--small">
              {t('อ่านบทความทั้งหมด', 'All articles and news')}
            </Link>
          </div>
          <ul className="article-grid">
            {articles.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band--tight duo" aria-label={t('ช่องทางซื้อ จัดเลี้ยง และพาร์ทเนอร์', 'Where to buy, catering and partners')}>
        <div className="wrap duo__grid">
          <Link to="/locations" className="duo__card duo__card--indigo">
            <h2>{t('สาขาและจุดจำหน่าย', 'Where to buy')}</h2>
            <p>
              {t(
                'หน้าร้านของเราที่ขอนแก่น ร้านที่มีของเราวางขาย และช่องทางสั่งออนไลน์สำหรับทุ่งหอมและของที่ระลึก',
                'Our shop in Khon Kaen, the places that stock us, and where to order Thung Hom drinks and merchandise online.',
              )}
            </p>
            <span className="duo__go">{t('หาร้านใกล้บ้าน', 'Find a shop near you')}</span>
          </Link>
          <Link to="/catering" className="duo__card duo__card--pink">
            <h2>{t('จัดเลี้ยง', 'Catering')}</h2>
            <p>
              {t(
                'งานบุญ งานแต่ง งานเลี้ยงบริษัท บาร์เครื่องดื่มอีสานไปตั้งที่งานของคุณ',
                'Merit-making ceremonies, weddings and company parties: we bring an Isan drinks bar to your event.',
              )}
            </p>
            <span className="duo__go">{t('วางแผนงานของคุณ', 'Plan your event')}</span>
          </Link>
          <Link to="/partners" className="duo__card duo__card--turmeric">
            <h2>{t('พาร์ทเนอร์', 'Partners')}</h2>
            <p>
              {t(
                'ร้านอาหาร ร้านของฝาก และบริษัทที่อยากเป็นตัวแทนจำหน่ายในพื้นที่ของตัวเอง',
                'Restaurants, gift shops and companies who would like to sell our range in their own area.',
              )}
            </p>
            <span className="duo__go">{t('มาเป็นพาร์ทเนอร์', 'Become a partner')}</span>
          </Link>
        </div>
      </section>

      <section className="band band--indigo follow" aria-labelledby="follow-title">
        <div className="wrap follow__inner">
          <h2 id="follow-title">{t('มีเรื่องอยากเล่า ทักมาได้เลย', 'Got a story to tell? Say hello')}</h2>
          <p>
            {t(
              'ข่าวใหม่ เรื่องเล่า และตารางเปิดโรงหมัก ลงที่ LINE OA ก่อนที่อื่น',
              'News, stories and brewhouse open days go up on our LINE OA before anywhere else.',
            )}
          </p>
          <div className="btn-row follow__row">
            <OutLink className="btn btn--line" href={SITE.lineUrl}>
              <LineIcon /> {t('แอด LINE', 'Add us on LINE')} {SITE.lineId}
            </OutLink>
            <OutLink className="btn btn--ghost" href={SITE.facebook.url}>
              <FacebookIcon /> Facebook
            </OutLink>
            <OutLink className="btn btn--ghost" href={SITE.instagram.url}>
              <InstagramIcon /> Instagram
            </OutLink>
          </div>
        </div>
      </section>
    </>
  )
}
