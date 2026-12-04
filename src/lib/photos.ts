import { PHOTO_ALT_EN } from '../data/en/photos'
import type { Lang } from './i18n'
import type { PhotoCredit } from './types'

// The credits file is written by the photo pipeline; until it exists the site falls back to woven panels.
const found = import.meta.glob<PhotoCredit[]>('../data/photo-credits.json', { eager: true, import: 'default' })
export const PHOTOS: PhotoCredit[] = Object.values(found)[0] ?? []

const bySlug = new Map(PHOTOS.map((p) => [p.slug, p]))

/** The credited photo, with English alt text on English pages */
export function photo(slug: string, lang: Lang = 'th'): PhotoCredit | undefined {
  const p = bySlug.get(slug)
  if (!p || lang === 'th' || !PHOTO_ALT_EN[slug]) return p
  return { ...p, alt: PHOTO_ALT_EN[slug] }
}
