import { kindLabel } from '../data/products'
import { ml } from '../lib/format'
import { Link, useLang } from '../lib/i18n'
import type { Product } from '../lib/types'
import { ProductVisual } from './Packshot'

export function ProductCard({ product, headingLevel = 3 }: { product: Product; headingLevel?: 2 | 3 }) {
  const { lang, t } = useLang()
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <article className={`pcard pcard--${product.kind}`}>
      <div className="pcard__stage">
        <ProductVisual product={product} className="pcard__visual" />
        {product.isNew && <span className="pcard__new">{t('ใหม่', 'New')}</span>}
      </div>
      <p className={`kind kind--${product.kind}`}>{kindLabel(product.kind, lang)}</p>
      <H className="pcard__name">
        <Link to={`/products/${product.slug}`}>{product.name}</Link>
      </H>
      <p className="pcard__spec">
        {product.abv !== undefined && <span>{t(`แอลกอฮอล์ ${product.abv}%`, `${product.abv}% ABV`)}</span>}
        {product.volumeMl && <span>{ml(product.volumeMl, lang)}</span>}
        {product.kind === 'soft' && <span>{t('ไม่มีแอลกอฮอล์', 'Alcohol-free')}</span>}
        {product.kind === 'merch' && <span>{product.style}</span>}
      </p>
    </article>
  )
}
