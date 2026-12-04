import type { Bi, Partner } from '../lib/types'

export const PARTNER_TYPE: Record<Partner['type'], Bi> = {
  distributor: { th: 'ตัวแทนจำหน่าย', en: 'Distributor' },
  restaurant: { th: 'ร้านอาหารและคาเฟ่', en: 'Restaurant or café' },
  community: { th: 'ชุมชนและกลุ่มผู้ผลิต', en: 'Community and growers' },
  brand: { th: 'แบรนด์ที่ทำงานร่วมกัน', en: 'Brand collaboration' },
}

/**
 * Partner businesses, each with a link out to its own site (UC09). Clicks on those links are counted
 * for the back office (UC13). The company has no appointed partners yet: every row is a SAMPLE, links go
 * to example.com, and the page marks each row.
 */
export const PARTNERS: Partner[] = [
  {
    id: 'sample-kkn',
    type: 'distributor',
    name: { th: 'ตัวอย่าง บริษัท ข้าวเหนียวการค้า จำกัด', en: 'Sample: Khao Niao Trading Co., Ltd.' },
    region: 'northeast',
    provinces: { th: 'ขอนแก่น มหาสารคาม กาฬสินธุ์', en: 'Khon Kaen, Maha Sarakham, Kalasin' },
    text: { th: 'ตัวแทนจำหน่ายรายพื้นที่ ดูแลร้านอาหารและร้านของฝาก', en: 'Area distributor for restaurants and souvenir shops' },
    url: 'https://example.com/?partner=sample-kkn',
    phone: '043-000-001',
    line: '@sample-kkn',
    sample: true,
  },
  {
    id: 'sample-ubon',
    type: 'distributor',
    name: { th: 'ตัวอย่าง ห้างหุ้นส่วนจำกัด มูนมังเทรด', en: 'Sample: Moonmang Trade Ltd. Partnership' },
    region: 'northeast',
    provinces: { th: 'อุบลราชธานี ศรีสะเกษ อำนาจเจริญ', en: 'Ubon Ratchathani, Si Sa Ket, Amnat Charoen' },
    text: { th: 'ร้านค้าส่งและมินิมาร์ท', en: 'Wholesalers and minimarts' },
    url: 'https://example.com/?partner=sample-ubon',
    phone: '045-000-002',
    sample: true,
  },
  {
    id: 'sample-bkk',
    type: 'distributor',
    name: { th: 'ตัวอย่าง บริษัท เสี่ยวดิสทริบิวชั่น จำกัด', en: 'Sample: Siao Distribution Co., Ltd.' },
    region: 'bangkok',
    provinces: { th: 'กรุงเทพมหานคร นนทบุรี ปทุมธานี', en: 'Bangkok, Nonthaburi, Pathum Thani' },
    text: { th: 'ร้านอาหารอีสานและโรงแรม', en: 'Isan restaurants and hotels' },
    url: 'https://example.com/?partner=sample-bkk',
    line: '@sample-bkk',
    sample: true,
  },
  {
    id: 'sample-weavers',
    type: 'community',
    name: { th: 'ตัวอย่าง กลุ่มทอผ้าคราม สกลนคร', en: 'Sample: Sakon Nakhon indigo weavers' },
    region: 'northeast',
    provinces: { th: 'สกลนคร', en: 'Sakon Nakhon' },
    text: { th: 'ทอและย้อมครามผ้าสำหรับของที่ระลึกลายขิด', en: 'Weave and indigo-dye the cloth for our khit merchandise' },
    url: 'https://example.com/?partner=sample-weavers',
    sample: true,
  },
  {
    id: 'sample-farmers',
    type: 'community',
    name: { th: 'ตัวอย่าง เครือข่ายชาวนาข้าวเหนียว ขอนแก่น', en: 'Sample: Khon Kaen sticky-rice farmers' },
    region: 'northeast',
    provinces: { th: 'ขอนแก่น', en: 'Khon Kaen' },
    text: { th: 'ปลูกข้าวเหนียว กข6 และข้าวก่ำที่เราใช้', en: 'Grow the RD6 and black sticky rice we use' },
    url: 'https://example.com/?partner=sample-farmers',
    sample: true,
  },
  {
    id: 'sample-cafe',
    type: 'restaurant',
    name: { th: 'ตัวอย่าง คาเฟ่งานคราฟต์อีสาน เชียงใหม่', en: 'Sample: Isan craft café, Chiang Mai' },
    region: 'north',
    provinces: { th: 'เชียงใหม่', en: 'Chiang Mai' },
    text: { th: 'เสิร์ฟเครื่องดื่มทุ่งหอมและวางของที่ระลึกลายขิด', en: 'Serves Thung Hom drinks and stocks our khit merchandise' },
    url: 'https://example.com/?partner=sample-cafe',
    sample: true,
  },
]

export function partnerName(id: string, lang: 'th' | 'en' = 'th'): string {
  return PARTNERS.find((p) => p.id === id)?.name[lang] ?? id
}
