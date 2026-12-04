import { describe, expect, it } from 'vitest'
import { ageOn, toGregorian } from './audience'
import { visibleArticles, visibleProducts } from './catalog'
import { motif, MOTIF_NAMES } from './khit'
import { dishes, DISHES, PRINCIPLES } from '../data/dishes'
import { ARTICLES } from '../data/articles'
import { ARTICLES_EN } from '../data/en/articles'
import { DISHES_EN, PRINCIPLES_EN } from '../data/en/dishes'
import { PHOTO_ALT_EN } from '../data/en/photos'
import { PRODUCTS_EN } from '../data/en/products'
import { BRANCHES, BUY_CHANNELS, OUTLETS } from '../data/locations'
import { PARTNERS } from '../data/partners'
import { productBySlug, PRODUCTS } from '../data/products'
import { countClicks } from './clicks'
import { langOf, localize, stripLang } from './i18n'
import { PHOTOS } from './photos'

describe('age check', () => {
  const today = new Date(2026, 10, 17) // 17 Nov 2026

  it('counts whole years, the birthday has to have passed', () => {
    expect(ageOn({ year: 2006, month: 11, day: 17 }, today)).toBe(20)
    expect(ageOn({ year: 2006, month: 11, day: 18 }, today)).toBe(19)
    expect(ageOn({ year: 2006, month: 12, day: 1 }, today)).toBe(19)
    expect(ageOn({ year: 2006, month: 1, day: 1 }, today)).toBe(20)
    expect(ageOn({ year: 2007, month: 1, day: 1 }, today)).toBe(19)
  })

  it('reads Buddhist-era years', () => {
    expect(toGregorian(2549)).toBe(2006)
    expect(toGregorian(2006)).toBe(2006)
  })
})

describe('what each audience sees', () => {
  it('hides every alcoholic product from minors and from visitors who have not answered', () => {
    for (const a of ['minor', null] as const) {
      const list = visibleProducts(a)
      expect(list.some((p) => p.alcohol)).toBe(false)
      expect(list.some((p) => p.kind === 'soft')).toBe(true)
      expect(list.some((p) => p.kind === 'merch')).toBe(true)
    }
    expect(visibleProducts('adult')).toHaveLength(PRODUCTS.length)
  })

  it('hides articles about alcohol from minors and sorts newest first', () => {
    const minor = visibleArticles('minor')
    expect(minor.every((a) => !a.adultOnly)).toBe(true)
    const adult = visibleArticles('adult')
    expect(adult.length).toBeGreaterThan(minor.length)
    for (let i = 1; i < adult.length; i++) expect(adult[i - 1].date >= adult[i].date).toBe(true)
  })
})

describe('content rules', () => {
  it('only sato is marked alcoholic, and every sato has an ABV', () => {
    for (const p of PRODUCTS) {
      expect(p.alcohol).toBe(p.kind === 'sato')
      if (p.alcohol) expect(p.abv).toBeGreaterThan(0)
    }
  })

  it('copy about the sato avoids words that praise or invite (Alcoholic Beverage Control Act)', () => {
    const banned = /อร่อย|พรีเมียม|ต้องลอง|ดีที่สุด|ฟิน|สุขภาพ|โพรไบโอติก|ช่วยย่อย|ลดราคา|โปรโมชั่น|สั่งซื้อ/
    for (const p of PRODUCTS.filter((x) => x.alcohol)) {
      const text = [p.summary, p.style, p.serve ?? '', ...p.story, ...p.facts.map((f) => f.value)].join(' ')
      expect(text).not.toMatch(banned)
    }
  })

  it('every pairing points at a real product, and every product pairing points at a real dish', () => {
    const slugs = new Set(PRODUCTS.map((p) => p.slug))
    const dishes = new Set(DISHES.map((d) => d.id))
    for (const d of DISHES) for (const x of d.pairs) expect(slugs.has(x.product)).toBe(true)
    for (const p of PRODUCTS) for (const d of p.pairs) expect(dishes.has(d)).toBe(true)
  })

  it('every dish offers minors at least one non-alcoholic drink', () => {
    for (const d of DISHES) {
      const soft = d.pairs.filter((x) => !PRODUCTS.find((p) => p.slug === x.product)!.alcohol)
      expect(soft.length).toBeGreaterThan(0)
    }
  })
})

describe('khit motifs', () => {
  it('parses every motif into a rectangular grid with lifted threads', () => {
    for (const name of MOTIF_NAMES) {
      const m = motif(name)
      expect(m.cells.length).toBeGreaterThan(4)
      for (const [x, y] of m.cells) {
        expect(x).toBeLessThan(m.w)
        expect(y).toBeLessThan(m.h)
      }
    }
  })
})

describe('two languages (UC03)', () => {
  it('maps paths between Thai and English', () => {
    expect(langOf('/')).toBe('th')
    expect(langOf('/products')).toBe('th')
    expect(langOf('/en')).toBe('en')
    expect(langOf('/en/products/sato-rd6')).toBe('en')
    expect(langOf('/english')).toBe('th')
    expect(localize('/', 'en')).toBe('/en')
    expect(localize('/products?kind=soft', 'en')).toBe('/en/products?kind=soft')
    expect(localize('/?x=1', 'en')).toBe('/en?x=1')
    expect(localize('#apply', 'en')).toBe('#apply')
    expect(localize('/products', 'th')).toBe('/products')
    expect(stripLang('/en')).toBe('/')
    expect(stripLang('/en/story')).toBe('/story')
    expect(stripLang('/story')).toBe('/story')
  })

  it('has English for every product, in the same shape as the Thai', () => {
    for (const p of PRODUCTS) {
      const en = PRODUCTS_EN[p.slug]
      expect(en, p.slug).toBeDefined()
      expect(en.facts.length, p.slug).toBe(p.facts.length)
      expect(en.story.length, p.slug).toBe(p.story.length)
      expect(en.ingredients.length, p.slug).toBe(p.ingredients.length)
      expect(!!en.serve, p.slug).toBe(!!p.serve)
      expect(JSON.stringify(en), p.slug).not.toMatch(/[ก-๙]/)
    }
    expect(Object.keys(PRODUCTS_EN).sort()).toEqual(PRODUCTS.map((p) => p.slug).sort())
  })

  it('has English for every article, block for block', () => {
    for (const a of ARTICLES) {
      const en = ARTICLES_EN[a.slug]
      expect(en, a.slug).toBeDefined()
      expect(en.body.map((b) => b.type), a.slug).toEqual(a.body.map((b) => b.type))
      expect(JSON.stringify(en), a.slug).not.toMatch(/[ก-๙]/)
    }
  })

  it('has English for every dish, pairing reason, principle and photo', () => {
    for (const d of DISHES) {
      const en = DISHES_EN[d.id]
      expect(en, d.id).toBeDefined()
      expect(Object.keys(en.why).sort(), d.id).toEqual(d.pairs.map((x) => x.product).sort())
    }
    expect(PRINCIPLES_EN).toHaveLength(PRINCIPLES.length)
    for (const p of PHOTOS) expect(PHOTO_ALT_EN[p.slug], p.slug).toBeTruthy()
  })

  it('lays English over Thai only on English pages', () => {
    expect(productBySlug('sato-rd6', 'th')!.name).toBe('สาโทข้าวเหนียว กข6')
    expect(productBySlug('sato-rd6', 'en')!.name).toBe('Sato RD6')
    expect(productBySlug('sato-rd6', 'en')!.abv).toBe(8)
    expect(dishes('en').find((d) => d.id === 'som-tam')!.pairs[0].why).toBe(DISHES_EN['som-tam'].why[DISHES[0].pairs[0].product])
  })

  it('English copy about the sato avoids words that praise or invite', () => {
    const banned = /delicious|tasty|premium|must[- ]try|\bbest\b|smooth|refreshing|healthy|probiotic|digest|discount|promotion|\border\b|\bbuy\b/i
    for (const p of PRODUCTS.filter((x) => x.alcohol)) {
      const en = PRODUCTS_EN[p.slug]
      const text = [en.summary, en.style, en.serve ?? '', ...en.story, ...en.facts.map((f) => f.value)].join(' ')
      expect(text, p.slug).not.toMatch(banned)
    }
    for (const d of DISHES) {
      for (const x of d.pairs.filter((y) => PRODUCTS.find((p) => p.slug === y.product)!.alcohol)) {
        expect(DISHES_EN[d.id].why[x.product], `${d.id} → ${x.product}`).not.toMatch(banned)
      }
    }
  })
})

describe('where to buy (UC06, UC08) and partners (UC09)', () => {
  it('never offers the sato online', () => {
    for (const c of BUY_CHANNELS) expect(c.sells as string[]).not.toContain('sato')
  })

  it('every place and partner has both languages and a unique id', () => {
    const bi = (v: { th: string; en: string }) => v.th.length > 0 && v.en.length > 0 && !/[ก-๙]/.test(v.en)
    for (const b of BRANCHES) for (const v of [b.name, b.address, b.note, ...b.hours.flat()]) expect(bi(v), b.id).toBe(true)
    for (const o of OUTLETS) for (const v of [o.name, o.province, o.address]) expect(bi(v), o.id).toBe(true)
    for (const p of PARTNERS) for (const v of [p.name, p.provinces, p.text]) expect(bi(v), p.id).toBe(true)
    for (const list of [BRANCHES, OUTLETS, PARTNERS, BUY_CHANNELS]) {
      const ids = list.map((x) => x.id)
      expect(new Set(ids).size).toBe(ids.length)
    }
  })

  it('every partner links out over https', () => {
    for (const p of PARTNERS) expect(p.url).toMatch(/^https:\/\//)
    for (const c of BUY_CHANNELS) expect(c.url).toMatch(/^https:\/\//)
  })

  it('marks every sample partner and point of sale as a sample', () => {
    for (const p of PARTNERS) expect(p.sample).toBe(true)
    for (const o of OUTLETS) expect(o.sample).toBe(true)
  })
})

describe('click counting (UC13)', () => {
  it('counts clicks per partner, within a period', () => {
    const now = Date.parse('2026-11-17T12:00:00Z')
    const day = 86_400_000
    const list = [
      { kind: 'partner' as const, id: 'a', at: new Date(now - 1 * day).toISOString(), from: '/partners' },
      { kind: 'partner' as const, id: 'a', at: new Date(now - 10 * day).toISOString(), from: '/partners' },
      { kind: 'partner' as const, id: 'b', at: new Date(now - 40 * day).toISOString(), from: '/partners' },
      { kind: 'buy' as const, id: 'line', at: new Date(now - 1 * day).toISOString(), from: '/products/khit-tee' },
    ]
    expect(countClicks(list, 'partner', 7, now)).toEqual(new Map([['a', 1]]))
    expect(countClicks(list, 'partner', 30, now)).toEqual(new Map([['a', 2]]))
    expect(countClicks(list, 'partner', undefined, now)).toEqual(new Map([['a', 2], ['b', 1]]))
    expect(countClicks(list, 'buy', 30, now).get('line')).toBe(1)
  })
})
