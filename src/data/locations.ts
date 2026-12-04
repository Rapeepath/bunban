import type { Bi, Branch, BuyChannel, Outlet, Region } from '../lib/types'
import { SITE } from './site'

export const REGIONS: { id: Region; name: Bi }[] = [
  { id: 'northeast', name: { th: 'อีสาน', en: 'Isan (north-east)' } },
  { id: 'bangkok', name: { th: 'กรุงเทพฯ และปริมณฑล', en: 'Bangkok and around' } },
  { id: 'north', name: { th: 'ภาคเหนือ', en: 'North' } },
  { id: 'central', name: { th: 'ภาคกลาง', en: 'Central' } },
  { id: 'east', name: { th: 'ภาคตะวันออก', en: 'East' } },
  { id: 'west', name: { th: 'ภาคตะวันตก', en: 'West' } },
  { id: 'south', name: { th: 'ภาคใต้', en: 'South' } },
]

/** SAMPLE: the company's own places (UC06). The office has no shop. */
export const BRANCHES: Branch[] = [
  {
    id: 'sri-chan',
    kind: 'shop',
    name: { th: 'สาขาถนนศรีจันทร์', en: 'Sri Chan Road shop' },
    address: {
      th: '88 ถนนศรีจันทร์ ตำบลในเมือง อำเภอเมืองขอนแก่น จังหวัดขอนแก่น 40000',
      en: '88 Sri Chan Road, Nai Mueang, Mueang Khon Kaen, Khon Kaen 40000',
    },
    hours: [[{ th: 'ทุกวัน', en: 'Every day' }, { th: '10:00–20:00', en: '10:00–20:00' }]],
    satoHours: { th: 'ขายเครื่องดื่มแอลกอฮอล์ 11:00–14:00 และ 17:00–20:00 ตามกฎหมาย', en: 'Alcohol is sold 11:00–14:00 and 17:00–20:00, as the law allows' },
    note: {
      th: 'หน้าร้านในเมือง มีเครื่องดื่มทุ่งหอมแช่เย็นและของที่ระลึกครบ รับของที่สั่งไว้ทาง LINE ได้',
      en: 'Our town-centre shop: chilled Thung Hom drinks, the full merchandise range, and pick-up for LINE orders.',
    },
    phone: '043-000-010',
    mapQuery: 'Sri Chan Road, Khon Kaen',
    sells: ['sato', 'soft', 'merch'],
  },
  {
    id: 'workshop',
    kind: 'workshop',
    name: { th: 'โรงหมักและห้องเรียนทุ่งหอม', en: 'Brewhouse and Thung Hom classroom' },
    address: {
      th: '9 หมู่ 3 ตำบลบ้านเป็ด อำเภอเมืองขอนแก่น จังหวัดขอนแก่น 40000',
      en: '9 Moo 3, Ban Pet, Mueang Khon Kaen, Khon Kaen 40000',
    },
    hours: [
      [{ th: 'เสาร์', en: 'Saturday' }, { th: '10:00–16:00 (นัดล่วงหน้า)', en: '10:00–16:00 (by appointment)' }],
      [{ th: 'วันอื่น', en: 'Other days' }, { th: 'ปิดรับผู้มาเยือน', en: 'Closed to visitors' }],
    ],
    note: {
      th: 'เยี่ยมชมแบบกลุ่มโดยนัดหมายทาง LINE อย่างน้อย 3 วันก่อนมา มีมุมขายเครื่องดื่มทุ่งหอมและของที่ระลึก',
      en: 'Group visits by appointment on LINE at least 3 days ahead. A small corner sells Thung Hom drinks and merchandise.',
    },
    phone: '043-000-020',
    mapQuery: 'Ban Pet, Khon Kaen',
    sells: ['soft', 'merch'],
  },
  {
    id: 'office',
    kind: 'office',
    name: { th: 'สำนักงาน', en: 'Office' },
    address: {
      th: '99 หมู่ 9 ตำบลในเมือง อำเภอเมืองขอนแก่น จังหวัดขอนแก่น 40000',
      en: '99 Moo 9, Nai Mueang, Mueang Khon Kaen, Khon Kaen 40000',
    },
    hours: [
      [{ th: 'จันทร์ถึงศุกร์', en: 'Monday to Friday' }, { th: '09:00–17:00', en: '09:00–17:00' }],
      [{ th: 'เสาร์ อาทิตย์ และวันหยุดนักขัตฤกษ์', en: 'Weekends and public holidays' }, { th: 'ปิด', en: 'Closed' }],
    ],
    note: {
      th: 'ติดต่อเรื่องพาร์ทเนอร์ จัดเลี้ยง สื่อ และคำถามทั่วไป ที่นี่ไม่มีหน้าร้าน',
      en: 'For partners, catering, press and general questions. There is no shop here.',
    },
    phone: SITE.phone,
    mapQuery: 'Khon Kaen',
    sells: [],
  },
]

export const OFFICE = BRANCHES.find((b) => b.kind === 'office')!

/**
 * Shops, restaurants and hotels that stock the products (UC06). None are appointed yet; these rows only
 * show how the listing will look and carry `sample: true`, which the page marks on every row.
 */
export const OUTLETS: Outlet[] = [
  {
    id: 'kkn-lake',
    name: { th: 'ตัวอย่าง ร้านอาหารอีสานริมบึง', en: 'Sample: Isan restaurant by the lake' },
    type: 'restaurant',
    region: 'northeast',
    province: { th: 'ขอนแก่น', en: 'Khon Kaen' },
    address: { th: 'ถนนรอบบึงแก่นนคร อำเภอเมืองขอนแก่น', en: 'Bueng Kaen Nakhon lakeside, Mueang Khon Kaen' },
    sells: ['sato', 'soft'],
    mapQuery: 'Bueng Kaen Nakhon, Khon Kaen',
    sample: true,
  },
  {
    id: 'kkn-airport',
    name: { th: 'ตัวอย่าง ร้านของฝากใกล้สนามบิน', en: 'Sample: souvenir shop near the airport' },
    type: 'souvenir',
    region: 'northeast',
    province: { th: 'ขอนแก่น', en: 'Khon Kaen' },
    address: { th: 'ถนนมิตรภาพ อำเภอเมืองขอนแก่น', en: 'Mittraphap Road, Mueang Khon Kaen' },
    sells: ['soft', 'merch'],
    mapQuery: 'Khon Kaen Airport',
    sample: true,
  },
  {
    id: 'udon-market',
    name: { th: 'ตัวอย่าง ร้านลาบหน้าตลาด', en: 'Sample: larb shop by the market' },
    type: 'restaurant',
    region: 'northeast',
    province: { th: 'อุดรธานี', en: 'Udon Thani' },
    address: { th: 'ใกล้ตลาดเทศบาล อำเภอเมืองอุดรธานี', en: 'Near the municipal market, Mueang Udon Thani' },
    sells: ['soft'],
    mapQuery: 'Udon Thani',
    sample: true,
  },
  {
    id: 'ubon-river',
    name: { th: 'ตัวอย่าง โรงแรมริมแม่น้ำมูล', en: 'Sample: hotel on the Mun River' },
    type: 'hotel',
    region: 'northeast',
    province: { th: 'อุบลราชธานี', en: 'Ubon Ratchathani' },
    address: { th: 'ริมแม่น้ำมูล อำเภอเมืองอุบลราชธานี', en: 'Mun riverside, Mueang Ubon Ratchathani' },
    sells: ['sato', 'soft', 'merch'],
    mapQuery: 'Ubon Ratchathani',
    sample: true,
  },
  {
    id: 'bkk-ari',
    name: { th: 'ตัวอย่าง ร้านอาหารอีสานย่านอารีย์', en: 'Sample: Isan restaurant in Ari' },
    type: 'restaurant',
    region: 'bangkok',
    province: { th: 'กรุงเทพมหานคร', en: 'Bangkok' },
    address: { th: 'ซอยอารีย์ เขตพญาไท', en: 'Soi Ari, Phaya Thai' },
    sells: ['sato', 'soft'],
    mapQuery: 'Ari, Bangkok',
    sample: true,
  },
  {
    id: 'nbi-craft',
    name: { th: 'ตัวอย่าง ร้านงานคราฟต์ชุมชน', en: 'Sample: community craft shop' },
    type: 'shop',
    region: 'bangkok',
    province: { th: 'นนทบุรี', en: 'Nonthaburi' },
    address: { th: 'อำเภอเมืองนนทบุรี', en: 'Mueang Nonthaburi' },
    sells: ['soft', 'merch'],
    mapQuery: 'Nonthaburi',
    sample: true,
  },
  {
    id: 'cnx-nimman',
    name: { th: 'ตัวอย่าง ร้านของฝากถนนนิมมานเหมินท์', en: 'Sample: gift shop on Nimmanhaemin Road' },
    type: 'souvenir',
    region: 'north',
    province: { th: 'เชียงใหม่', en: 'Chiang Mai' },
    address: { th: 'ถนนนิมมานเหมินท์ อำเภอเมืองเชียงใหม่', en: 'Nimmanhaemin Road, Mueang Chiang Mai' },
    sells: ['soft', 'merch'],
    mapQuery: 'Nimmanhaemin Road, Chiang Mai',
    sample: true,
  },
]

export const OUTLET_TYPE: Record<Outlet['type'], Bi> = {
  restaurant: { th: 'ร้านอาหาร', en: 'Restaurant' },
  souvenir: { th: 'ร้านของฝาก', en: 'Souvenir shop' },
  shop: { th: 'ร้านค้า', en: 'Shop' },
  hotel: { th: 'โรงแรม', en: 'Hotel' },
}

/**
 * SAMPLE online channels (UC08), for Thung Hom drinks and merchandise only. Selling alcohol online is
 * banned (ประกาศคณะกรรมการควบคุมเครื่องดื่มแอลกอฮอล์ พ.ศ. 2563), so the sato never appears here.
 */
export const BUY_CHANNELS: BuyChannel[] = [
  {
    id: 'line',
    name: 'LINE OA',
    url: SITE.lineUrl,
    sells: ['soft', 'merch'],
    note: { th: 'สั่งในแชต รับที่หน้าร้านหรือให้ส่งถึงบ้าน', en: 'Order in chat, then collect in store or have it delivered' },
  },
  {
    id: 'shopee',
    name: 'Shopee',
    url: 'https://shopee.co.th/boonbaanwaanjai',
    sells: ['soft', 'merch'],
    note: { th: 'ร้านของเราบน Shopee', en: 'Our shop on Shopee' },
  },
  {
    id: 'lazada',
    name: 'Lazada',
    url: 'https://www.lazada.co.th/shop/boonbaanwaanjai',
    sells: ['merch'],
    note: { th: 'ของที่ระลึกลายขิด', en: 'Khit merchandise' },
  },
]
