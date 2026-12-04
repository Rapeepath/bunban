import { useSearchParams } from 'react-router'
import { KhitBand } from '../components/Khit'
import { ProductCard } from '../components/ProductCard'
import { Warning } from '../components/Warning'
import { SITE } from '../data/site'
import { useAudience } from '../lib/audience'
import { visibleProducts } from '../lib/catalog'
import { Link, useLang, type Lang } from '../lib/i18n'
import { tie } from '../lib/tie'
import { useTitle } from '../lib/useTitle'
import type { Bi, Product, ProductKind } from '../lib/types'

const GROUPS: { kind: ProductKind; title: Bi; chip: Bi; text: Bi }[] = [
  {
    kind: 'sato',
    title: { th: 'สาโท', en: 'Sato' },
    chip: { th: 'สาโท', en: 'Sato' },
    text: {
      th: 'สุราแช่จากข้าวเหนียวหมักลูกแป้ง แต่ละตัวแสดงด้วยลายขิดประจำตัวแทนภาพขวด ตามกฎหมายควบคุมเครื่องดื่มแอลกอฮอล์ ไม่มีราคาและไม่จำหน่ายออนไลน์',
      en: 'A fermented drink of sticky rice and luk paeng, a traditional rice starter. Each one is shown by its own woven pattern instead of the bottle, as Thai alcohol law requires. No prices, and not sold online.',
    },
  },
  {
    kind: 'soft',
    title: { th: `${SITE.softBrand} ไม่มีแอลกอฮอล์`, en: `${SITE.softBrandEn}, alcohol-free` },
    chip: { th: SITE.softBrand, en: SITE.softBrandEn },
    text: {
      th: 'เครื่องดื่มจากข้าว ผลไม้ และสมุนไพรอีสาน ทุกขวดและกระป๋องไม่มีแอลกอฮอล์',
      en: 'Drinks made from Isan rice, fruit and herbs. Every bottle and can is alcohol-free.',
    },
  },
  {
    kind: 'merch',
    title: { th: 'ของที่ระลึก', en: 'Merchandise' },
    chip: { th: 'ของที่ระลึก', en: 'Merchandise' },
    text: {
      th: 'เสื้อ ถุงผ้า และผ้าทอ ลายขิดชุดเดียวกับที่ใช้ทั่วเว็บ สอบถามไซซ์และสีได้ทาง LINE',
      en: 'T-shirts, tote bags and handwoven cloth in the same khit patterns you see across this site. Ask about sizes and colours on LINE.',
    },
  },
]

type Sort = 'featured' | 'name' | 'new'

function sortProducts(list: Product[], sort: Sort, lang: Lang) {
  if (sort === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name, lang))
  if (sort === 'new') return [...list].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew))
  return list
}

export default function ProductsPage() {
  const { audience, isAdult } = useAudience()
  const { lang, t, pick } = useLang()
  const [params, setParams] = useSearchParams()
  useTitle(t('ผลิตภัณฑ์', 'Products'))

  const groups = GROUPS.filter((g) => isAdult || g.kind !== 'sato')
  const asked = params.get('kind') as ProductKind | null
  const kind = groups.some((g) => g.kind === asked) ? asked : null
  const sort = (['featured', 'name', 'new'].includes(params.get('sort') ?? '') ? params.get('sort') : 'featured') as Sort
  const all = visibleProducts(audience, lang)

  function update(next: { kind?: ProductKind | null; sort?: Sort }) {
    const p = new URLSearchParams(params)
    if (next.kind !== undefined) (next.kind ? p.set('kind', next.kind) : p.delete('kind'))
    if (next.sort !== undefined) (next.sort === 'featured' ? p.delete('sort') : p.set('sort', next.sort))
    setParams(p, { replace: true })
  }

  const shown = groups.filter((g) => !kind || g.kind === kind)
  const count = all.filter((p) => !kind || p.kind === kind).length

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ol className="crumbs">
            <li>
              <Link to="/">{t('หน้าแรก', 'Home')}</Link>
            </li>
            <li aria-current="page">{t('ผลิตภัณฑ์', 'Products')}</li>
          </ol>
          <h1>{t('เครื่องดื่มและของที่ระลึก', 'Drinks and merchandise')}</h1>
          <p className="lede">
            {tie(
              isAdult
                ? t(
                    'สาโทข้าวเหนียว เครื่องดื่มทุ่งหอมที่ไม่มีแอลกอฮอล์ และของที่ระลึกลายขิด กดดูข้อมูลวัตถุดิบและวิธีทำของแต่ละตัว',
                    'Sticky-rice sato, alcohol-free Thung Hom drinks and khit-woven merchandise. Open any of them to see what it is made from and how.',
                  )
                : t(
                    'เครื่องดื่มทุ่งหอมที่ไม่มีแอลกอฮอล์ และของที่ระลึกลายขิด กดดูข้อมูลวัตถุดิบและเรื่องเล่าของแต่ละตัว',
                    'Alcohol-free Thung Hom drinks and khit-woven merchandise. Open any of them for its ingredients and its story.',
                  ),
            )}
          </p>
        </div>
      </header>
      <KhitBand motifs={['grain', 'diamond', 'grain', 'flower']} cell={4} />

      <section className="band band--tight">
        <div className="wrap">
          <div className="toolbar">
            <div className="chips" role="group" aria-label={t('หมวด', 'Category')}>
              <button type="button" className="chip" aria-pressed={!kind} onClick={() => update({ kind: null })}>
                {t('ทั้งหมด', 'All')}
              </button>
              {groups.map((g) => (
                <button key={g.kind} type="button" className="chip" aria-pressed={kind === g.kind} onClick={() => update({ kind: g.kind })}>
                  {pick(g.chip)}
                </button>
              ))}
            </div>
            <div className="toolbar__end">
              <p aria-live="polite" className="toolbar__count">
                {t(`${count} รายการ`, count === 1 ? '1 item' : `${count} items`)}
              </p>
              <div className="field field--inline">
                <label htmlFor="sort">{t('เรียง', 'Sort')}</label>
                <select id="sort" value={sort} onChange={(e) => update({ sort: e.target.value as Sort })}>
                  <option value="featured">{t('ตามที่เราแนะนำ', 'Featured')}</option>
                  <option value="new">{t('ตัวใหม่ก่อน', 'Newest first')}</option>
                  <option value="name">{t('ชื่อ ก ถึง ฮ', 'Name, A to Z')}</option>
                </select>
              </div>
            </div>
          </div>

          {shown.map((g, i) => {
            const items = sortProducts(
              all.filter((p) => p.kind === g.kind),
              sort,
              lang,
            )
            return (
              <section key={g.kind} className="pgroup" aria-labelledby={`g-${g.kind}`}>
                <div className="pgroup__head">
                  <h2 id={`g-${g.kind}`}>{pick(g.title)}</h2>
                  <p>{tie(pick(g.text))}</p>
                </div>
                {g.kind === 'sato' && <Warning index={i} compact />}
                <ul className="product-grid">
                  {items.map((p) => (
                    <li key={p.slug}>
                      <ProductCard product={p} />
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}

          {audience === 'minor' && (
            <p className="notice pgroup__note">
              {t(
                'กำลังแสดงเฉพาะเครื่องดื่มไม่มีแอลกอฮอล์และของที่ระลึก เพราะคุณยืนยันว่ายังอายุไม่ถึง 20 ปี',
                'Showing only alcohol-free drinks and merchandise, because you told us you are under 20.',
              )}
            </p>
          )}
        </div>
      </section>
    </>
  )
}
