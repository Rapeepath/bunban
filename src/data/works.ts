import type { Milestone, Work } from '../lib/types'

/*
 * SAMPLE story and past work for the story page (UC04). Placeholders until the company sends its own
 * timeline; the page says so. No awards or certifications are claimed here, and nothing about the sato,
 * so the section reads the same for every visitor.
 */

/** Years are Gregorian; the page shows them in the Buddhist era in Thai */
export const MILESTONES: Milestone[] = [
  {
    year: 2022,
    title: { th: 'เริ่มที่ครัวบ้านเป็ด', en: 'A kitchen in Ban Pet' },
    text: {
      th: 'ทดลองทำเครื่องดื่มจากข้าวและสมุนไพร กับเครือข่ายชาวนา 12 ครอบครัวในขอนแก่น',
      en: 'First rice and herb drinks, made with a network of 12 farming families in Khon Kaen.',
    },
  },
  {
    year: 2023,
    title: { th: 'เปิดโรงหมักและห้องเรียนทุ่งหอม', en: 'The brewhouse and classroom open' },
    text: {
      th: 'รับนักเรียนและผู้มาเยือนมาเรียนทำน้ำสมุนไพรทุกวันเสาร์',
      en: 'Students and visitors come to learn herbal drinks every Saturday.',
    },
  },
  {
    year: 2024,
    title: { th: 'ของที่ระลึกลายขิดชุดแรก', en: 'Our first khit merchandise' },
    text: {
      th: 'ทอและย้อมครามร่วมกับกลุ่มทอผ้าในสกลนคร ชื่อกลุ่มอยู่บนป้ายทุกชิ้น',
      en: 'Woven and indigo-dyed with a weavers’ group in Sakon Nakhon, credited on every tag.',
    },
  },
  {
    year: 2025,
    title: { th: 'บาร์ทุ่งหอมนอกจังหวัดครั้งแรก', en: 'Our first bar outside the province' },
    text: {
      th: 'ตั้งบาร์เครื่องดื่มไม่มีแอลกอฮอล์ในงานเทศกาลอาหารอีสานที่กรุงเทพฯ',
      en: 'An alcohol-free Thung Hom bar at an Isan food festival in Bangkok.',
    },
  },
  {
    year: 2026,
    title: { th: 'เปิดหน้าร้านสาขาถนนศรีจันทร์', en: 'The Sri Chan Road shop opens' },
    text: {
      th: 'หน้าร้านสาขาที่สอง ในเมืองขอนแก่น',
      en: 'Our second shop, in the centre of Khon Kaen.',
    },
  },
]

export const WORKS: Work[] = [
  {
    id: 'events',
    photo: 'shared-meal',
    title: { th: 'บาร์เครื่องดื่มในงานบุญและงานแต่ง', en: 'Drinks bars for ceremonies and weddings' },
    text: {
      th: 'ตั้งบาร์ทุ่งหอมให้งานบุญ งานบวช งานแต่ง และงานเลี้ยงบริษัท',
      en: 'Thung Hom bars for merit-making, ordinations, weddings and company parties.',
    },
    facts: [
      { th: 'งานละ 50 ถึง 500 แขก', en: '50 to 500 guests an event' },
      { th: 'ทั่วภาคอีสานและกรุงเทพฯ', en: 'Across Isan and Bangkok' },
    ],
  },
  {
    id: 'classroom',
    photo: 'lemongrass',
    title: { th: 'ห้องเรียนทุ่งหอม', en: 'The Thung Hom classroom' },
    text: {
      th: 'เวิร์กช็อปต้มน้ำสมุนไพรสำหรับโรงเรียน กลุ่มนักท่องเที่ยว และทีมบริษัท',
      en: 'Herbal-drink workshops for schools, visiting groups and company teams.',
    },
    facts: [
      { th: 'ทุกวันเสาร์ นัดล่วงหน้า', en: 'Saturdays, by appointment' },
      { th: 'กลุ่มละไม่เกิน 40 คน', en: 'Up to 40 people a group' },
    ],
  },
  {
    id: 'weavers',
    photo: 'indigo-cloth',
    title: { th: 'ของที่ระลึกกับกลุ่มทอผ้า', en: 'Merchandise made with weavers' },
    text: {
      th: 'ลายขิดบนเสื้อ ถุงผ้า และผ้าขาวม้า ทำร่วมกับกลุ่มทอผ้าในภาคอีสาน',
      en: 'Khit patterns on tees, totes and pha khao ma cloths, made with weaving groups in Isan.',
    },
    facts: [
      { th: 'ย้อมครามธรรมชาติ', en: 'Natural indigo dye' },
      { th: 'ชื่อกลุ่มทอบนป้ายทุกชิ้น', en: 'Weavers credited on every tag' },
    ],
  },
]
