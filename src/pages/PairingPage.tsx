import { useSearchParams } from 'react-router'
import { KhitBand, KhitMotif } from '../components/Khit'
import { ProductVisual } from '../components/Packshot'
import { Photo } from '../components/Photo'
import { Share } from '../components/Share'
import { Warning } from '../components/Warning'
import { dishes, principles } from '../data/dishes'
import { productBySlug } from '../data/products'
import { useAudience } from '../lib/audience'
import { Link, useLang } from '../lib/i18n'
import type { MotifName } from '../lib/khit'
import { useTitle } from '../lib/useTitle'
import './PairingPage.css'

const PRINCIPLE_MOTIFS: MotifName[] = ['heart', 'zigzag', 'flower', 'grain']

export default function PairingPage() {
  const { isAdult } = useAudience()
  const { lang, t } = useLang()
  const [params, setParams] = useSearchParams()
  useTitle(t('จับคู่กับข้าว', 'Food pairing'))

  const list = dishes(lang)
  const dish = list.find((d) => d.id === params.get('dish')) ?? list[0]
  const pairs = dish.pairs
    .map((x) => ({ ...x, p: productBySlug(x.product, lang)! }))
    .filter((x) => x.p && (isAdult || !x.p.alcohol))
  const soft = pairs.filter((x) => !x.p.alcohol)
  const sato = pairs.filter((x) => x.p.alcohol)
  const heading = t('กับข้าวอีสาน กินคู่กับอะไรดี', 'Isan dishes, and what goes with them')

  function choose(id: string) {
    setParams({ dish: id }, { replace: true, preventScrollReset: true })
  }

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ol className="crumbs">
            <li>
              <Link to="/">{t('หน้าแรก', 'Home')}</Link>
            </li>
            <li aria-current="page">{t('จับคู่กับข้าว', 'Food pairing')}</li>
          </ol>
          <h1>{heading}</h1>
          <p className="lede">
            {t(
              'เลือกกับข้าวหนึ่งจาน แล้วดูว่าเครื่องดื่มตัวไหนเข้ากัน และเข้ากันเพราะอะไร',
              'Pick a dish to see which drinks go with it, and why.',
            )}
          </p>
        </div>
      </header>
      <KhitBand motifs={['zigzag', 'grain', 'zigzag', 'diamond']} cell={4} />

      <section className="band band--tight" aria-labelledby="rules">
        <div className="wrap">
          <h2 id="rules" className="sr-only">
            {t('หลักการจับคู่', 'How we pair')}
          </h2>
          <ul className="principles">
            {principles(lang).map((r, i) => (
              <li key={r.title}>
                <KhitMotif name={PRINCIPLE_MOTIFS[i]} size={28} color="var(--pink-ink)" />
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band--rice pairing" aria-labelledby="pick-title">
        <div className="wrap">
          <h2 id="pick-title" className="pairing__title">
            {t('เลือกกับข้าว', 'Pick a dish')}
          </h2>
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
                  <li key={p.slug} className="pair-item">
                    <span className="pair-item__visual pair-item__visual--soft">
                      <ProductVisual product={p} />
                    </span>
                    <div>
                      <Link to={`/products/${p.slug}`} className="pair-item__name">
                        {p.name}
                      </Link>
                      <p>{why}</p>
                    </div>
                  </li>
                ))}
              </ul>

              {isAdult && sato.length > 0 && (
                <>
                  <h3>{t('สาโท', 'Sato')}</h3>
                  <Warning index={1} compact />
                  <ul className="pair-list">
                    {sato.map(({ p, why }) => (
                      <li key={p.slug} className="pair-item">
                        <span className="pair-item__visual pair-item__visual--sato">
                          <ProductVisual product={p} />
                        </span>
                        <div>
                          <Link to={`/products/${p.slug}`} className="pair-item__name">
                            {p.name}
                          </Link>
                          <p>{why}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {!isAdult && (
        <section className="band band--tight">
          <div className="wrap">
            <Share title={heading} path="/pairing" />
          </div>
        </section>
      )}
    </>
  )
}
