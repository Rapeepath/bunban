import type { MotifName } from './khit'

/** Who the visitor said they are at the age check. `null` = not asked yet. */
export type Audience = 'adult' | 'minor'

export type ProductKind = 'sato' | 'soft' | 'merch'

/** How a product is drawn when a picture of it may be shown */
export type PackShape = 'swing' | 'longneck' | 'can' | 'small' | 'tee' | 'tote' | 'cloth' | 'sticker'

export interface Weave {
  motif: MotifName
  /** weft colour (the motif) */
  weft: string
  /** ground colour */
  ground: string
  /** second weft colour, used on alternate repeats */
  accent?: string
}

export interface ProductFact {
  label: string
  value: string
}

export interface Product {
  slug: string
  kind: ProductKind
  /** true for anything with alcohol: hidden from visitors under 20, never priced, never shared */
  alcohol: boolean
  name: string
  /** romanised name, used on labels and in the English breadcrumb */
  roman: string
  /** one factual line under the name */
  summary: string
  abv?: number
  volumeMl?: number
  /** e.g. "สาโทหมักธรรมชาติ ไม่กรองใส" */
  style: string
  facts: ProductFact[]
  ingredients: string[]
  /** 0–5, descriptive (what it is like), never evaluative */
  profile?: { sweet: number; sour: number; fizz: number; body: number }
  /** how it is usually served: temperature, glass, keeping */
  serve?: string
  story: string[]
  pairs: string[]
  weave: Weave
  shape: PackShape
  /** label text drawn on the pack, short */
  labelText: string
  isNew?: boolean
  /** photo slug of the main ingredient or craft, shown beside the story */
  ingredientPhoto?: string
}

export interface Dish {
  id: string
  name: string
  photo: string
  /** flavour words that drive the pairing, e.g. เผ็ด เปรี้ยว */
  taste: string[]
  note: string
  /** product slug → why it fits */
  pairs: { product: string; why: string }[]
}

export type ArticleCategory = 'story' | 'rice' | 'food' | 'news' | 'sato'

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'photo'; photo: string; caption?: string }

export interface Article {
  slug: string
  title: string
  excerpt: string
  category: ArticleCategory
  /** ISO date (Gregorian), shown in Buddhist era */
  date: string
  /** photo slug from photo-credits.json */
  cover: string
  /** true when the article is about alcohol: hidden from visitors under 20 */
  adultOnly: boolean
  readMinutes: number
  body: ArticleBlock[]
}

/** A piece of copy in both site languages */
export interface Bi {
  th: string
  en: string
}

/*
 * English overlays. Thai is the source; each English file in src/data/en/ holds only the visitor-facing
 * text, keyed by slug or id, and is laid over the Thai record at read time. Lists (facts, story, body)
 * replace the Thai list whole, in the same order.
 */
export type ProductText = Pick<Product, 'name' | 'summary' | 'style' | 'facts' | 'ingredients' | 'story'> & { serve?: string }
export type ArticleText = Pick<Article, 'title' | 'excerpt' | 'body'> & { readMinutes?: number }
export interface DishText {
  name: string
  taste: string[]
  note: string
  /** product slug → why it fits, same keys as the Thai `pairs` */
  why: Record<string, string>
}

/** A place the company runs itself (UC06) */
export interface Branch {
  id: string
  kind: 'shop' | 'workshop' | 'office'
  name: Bi
  address: Bi
  hours: [Bi, Bi][]
  /** when alcohol may be sold there, shown to adults only */
  satoHours?: Bi
  note: Bi
  phone: string
  mapQuery: string
  /** what can be bought there; empty for the office */
  sells: ProductKind[]
}

/** A shop, restaurant or hotel that stocks the products (UC06) */
export interface Outlet {
  id: string
  name: Bi
  type: 'restaurant' | 'souvenir' | 'shop' | 'hotel'
  region: Region
  province: Bi
  address: Bi
  sells: ProductKind[]
  mapQuery: string
  sample?: boolean
}

/** Where the non-alcoholic line and merch can be bought online (UC08). Never the sato. */
export interface BuyChannel {
  id: string
  name: string
  url: string
  sells: Exclude<ProductKind, 'sato'>[]
  note: Bi
}

export type Region = 'north' | 'northeast' | 'central' | 'east' | 'west' | 'south' | 'bangkok'

/** A partner business with a link out to its own site (UC09); clicks are counted for UC13 */
export interface Partner {
  id: string
  type: 'distributor' | 'restaurant' | 'community' | 'brand'
  name: Bi
  region: Region
  provinces: Bi
  text: Bi
  url: string
  phone?: string
  line?: string
  sample?: boolean
}

/** A milestone or a piece of past work on the story page (UC04) */
export interface Milestone {
  year: number
  title: Bi
  text: Bi
}

export interface Work {
  id: string
  photo: string
  title: Bi
  text: Bi
  facts: Bi[]
}

export interface PhotoCredit {
  slug: string
  file: string
  width: number
  height: number
  title: string
  author: string
  license: string
  licenseUrl: string
  source: string
  alt: string
}
