import type { Bi } from '../lib/types'

/**
 * Company details and channels. Everything marked SAMPLE is a stand-in until the company sends the real
 * details; the footer says so while `sampleContent` is true.
 */
export const SITE = {
  company: 'บริษัท บุญบ้านหวานใจ จำกัด',
  companyEn: 'Boon Baan Waanjai Co., Ltd.',
  brand: 'บุญบ้านหวานใจ',
  brandEn: 'Boon Baan Waanjai',
  /** the non-alcoholic line has its own name and look, so it never reads as a stand-in for the sato */
  softBrand: 'ทุ่งหอม',
  softBrandEn: 'Thung Hom',
  sampleContent: true,

  // SAMPLE contact details (".example" is a reserved domain, so nothing here reaches a real inbox)
  email: 'hello@boonbaanwaanjai.example',
  phone: '043-000-000',
  phoneHref: 'tel:043000000',
  lineId: '@boonbaanwaanjai',
  lineUrl: 'https://line.me/R/ti/p/@boonbaanwaanjai',
  facebook: { handle: 'บุญบ้านหวานใจ', url: 'https://www.facebook.com/boonbaanwaanjai' },
  instagram: { handle: 'boonbaanwaanjai', url: 'https://www.instagram.com/boonbaanwaanjai' },

  /**
   * Thai law (กฎกระทรวง พ.ศ. 2553 under the Alcoholic Beverage Control Act, kept in force by the 2568
   * amendment until new rules are issued) forbids pictures of an alcoholic product or any part of its
   * packaging. With this off, each sato is shown by its woven signature instead of its bottle. Turn on only
   * after the company's lawyer confirms the rules allow it.
   */
  showAlcoholPackshots: false,
} as const

/**
 * The three warnings set by the 2557 announcement, rotated on pages that mention the sato. The Thai text
 * is the statutory one and shows in both languages; English pages add a translation underneath.
 */
export const WARNINGS = ['สุราเป็นเหตุก่อมะเร็งได้', 'สุราเป็นเหตุให้พิการได้', 'สุราเป็นเหตุให้สมองเสื่อมได้'] as const
export const WARNINGS_EN = ['Alcohol can cause cancer', 'Alcohol can cause disability', 'Alcohol can cause dementia'] as const
export const WARNING_HOTLINE = 'ศูนย์รับเรื่องร้องเรียนบุหรี่และสุรา โทร. 0-2590-3342 สายด่วน 1422'
export const WARNING_HOTLINE_EN = 'Tobacco and alcohol complaints centre: 0-2590-3342, hotline 1422'

/** Main menu, in the order of the visitor use cases (UC04 to UC11); food pairing sits with the products */
export const NAV: ({ to: string } & Bi)[] = [
  { to: '/story', th: 'เรื่องราวและผลงาน', en: 'Story & work' },
  { to: '/products', th: 'ผลิตภัณฑ์', en: 'Products' },
  { to: '/pairing', th: 'จับคู่กับข้าว', en: 'Food pairing' },
  { to: '/locations', th: 'สาขาและจุดจำหน่าย', en: 'Where to buy' },
  { to: '/articles', th: 'บทความและข่าว', en: 'Articles & news' },
  { to: '/partners', th: 'พาร์ทเนอร์', en: 'Partners' },
  { to: '/catering', th: 'จัดเลี้ยง', en: 'Catering' },
  { to: '/contact', th: 'ติดต่อเรา', en: 'Contact' },
]
