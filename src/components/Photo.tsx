import { useLang } from '../lib/i18n'
import { photo } from '../lib/photos'
import { KhitSwatch } from './Khit'

/**
 * A credited Commons photo by slug, with English alt text on English pages. Until the photo exists, a
 * woven panel holds its place so layouts keep their shape.
 */
export function Photo({
  slug,
  className,
  alt,
  eager = false,
  sizes,
}: {
  slug: string
  className?: string
  alt?: string
  eager?: boolean
  sizes?: string
}) {
  const { lang } = useLang()
  const p = photo(slug, lang)
  if (!p) {
    return (
      <span className={['photo photo--missing', className].filter(Boolean).join(' ')}>
        <KhitSwatch weave={{ motif: 'grain', weft: '#c9cde6', ground: '#e8eaf5' }} />
      </span>
    )
  }
  return (
    <img
      className={['photo', className].filter(Boolean).join(' ')}
      src={p.file}
      alt={alt ?? p.alt}
      width={p.width}
      height={p.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      sizes={sizes}
    />
  )
}
