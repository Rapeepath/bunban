import type { Lang } from '../lib/i18n'
import type { Dish } from '../lib/types'
import { DISHES_EN, PRINCIPLES_EN } from './en/dishes'

/**
 * Isan dishes and the drinks that sit beside them. Each reason names the flavour principle at work
 * (sweet rests a chilli-hot tongue, sour meets sour, bubbles lift fat), not a verdict on the drink.
 */
export const DISHES: Dish[] = [
  {
    id: 'som-tam',
    name: 'ส้มตำ',
    photo: 'som-tam',
    taste: ['เผ็ด', 'เปรี้ยว', 'เค็ม'],
    note: 'ตำปู ตำปลาร้า หรือตำไทย รสนำคือเผ็ดกับเปรี้ยว',
    pairs: [
      { product: 'mak-mao-soda', why: 'เปรี้ยวเจอเปรี้ยว รสหมากเม่าไปทางเดียวกับมะนาวในครก ฟองโซดาช่วยล้างความเผ็ด' },
      { product: 'butterfly-pea-lime', why: 'ความหวานจากน้ำผึ้งพักลิ้นระหว่างคำเผ็ด' },
      { product: 'sato-rd6', why: 'หลักการเดียวกับน้ำหวานคู่ของเผ็ด ความหวานของข้าวพักลิ้นจากพริก' },
    ],
  },
  {
    id: 'larb',
    name: 'ลาบหมู',
    photo: 'larb',
    taste: ['เผ็ด', 'หอมข้าวคั่ว', 'เปรี้ยว'],
    note: 'ข้าวคั่วกับพริกป่นให้กลิ่นหอมไหม้ที่เป็นหัวใจของจาน',
    pairs: [
      { product: 'mak-mao-soda', why: 'ความฝาดของหมากเม่าตัดกับไขมันหมู ความเปรี้ยวรับกับมะนาว' },
      { product: 'sato-rd6', why: 'กลิ่นข้าวในน้ำสาโทเป็นพวกเดียวกับข้าวคั่วในลาบ' },
      { product: 'sato-mak-mao', why: 'เปรี้ยวรับกับเปรี้ยว รสฝาดช่วยเรื่องความมัน' },
    ],
  },
  {
    id: 'gai-yang',
    name: 'ไก่ย่าง',
    photo: 'gai-yang',
    taste: ['หอมควัน', 'มัน', 'เค็มนิด'],
    note: 'หนังกรอบ กลิ่นควันถ่าน จิ้มแจ่วรสเปรี้ยวหวาน',
    pairs: [
      { product: 'lemongrass-pandan-soda', why: 'กลิ่นตะไคร้ใบเตยอยู่ในน้ำหมักไก่อยู่แล้ว ฟองช่วยเรื่องความมันของหนัง' },
      { product: 'germinated-rice-drink', why: 'รสข้าวนุ่ม ๆ เข้ากับเนื้อไก่ที่ไม่เผ็ด เหมาะกับคนที่กินเผ็ดไม่ได้' },
      { product: 'sato-khao-kam', why: 'เนื้อน้ำที่หนักของข้าวก่ำรับกับกลิ่นควันและความมัน' },
      { product: 'sato-bottle-ferment', why: 'ฟองช่วยล้างความมันจากหนังไก่' },
    ],
  },
  {
    id: 'sai-krok',
    name: 'ไส้กรอกอีสาน',
    photo: 'sai-krok',
    taste: ['เปรี้ยว', 'มัน', 'กระเทียม'],
    note: 'เปรี้ยวจากการหมัก กินกับขิงซอย พริกสด และกะหล่ำปลี',
    pairs: [
      { product: 'mak-mao-soda', why: 'ความซ่ากับความเปรี้ยวของผลไม้รับกับไส้กรอกที่หมักจนเปรี้ยว' },
      { product: 'sato-bottle-ferment', why: 'ของหมักคู่ของหมัก ฟองตัดความมันของหมูบด' },
      { product: 'sato-khao-kam', why: 'รสข้าวที่เข้มรับกับกระเทียมและความมัน' },
    ],
  },
  {
    id: 'nam-tok',
    name: 'คอหมูย่าง',
    photo: 'nam-tok',
    taste: ['หอมควัน', 'มัน', 'แจ่วเผ็ด'],
    note: 'คอหมูหมักย่างถ่านจนขอบไหม้ หั่นชิ้นจิ้มแจ่วพริกแห้ง',
    pairs: [
      { product: 'lemongrass-pandan-soda', why: 'กลิ่นตะไคร้กับฟองโซดาช่วยตัดความมันของคอหมู' },
      { product: 'sato-khao-kam', why: 'เนื้อน้ำที่หนักรับกับหมูย่างชิ้นหนา' },
      { product: 'sato-mak-mao', why: 'ความเปรี้ยวของผลเม่ารับกับแจ่วรสเปรี้ยวเผ็ด' },
    ],
  },
  {
    id: 'jaew',
    name: 'แจ่วกับผักสด',
    photo: 'jaew',
    taste: ['เค็ม', 'นัว', 'เผ็ด'],
    note: 'น้ำพริกถ้วยเล็กกับผักสดเต็มจาน กินกับข้าวเหนียว รสเค็มนัวมาจากปลาร้าหรือกะปิ',
    pairs: [
      { product: 'butterfly-pea-lime', why: 'เปรี้ยวหวานสดชื่นช่วยพักรสเค็มเข้มของน้ำพริก' },
      { product: 'sato-rd6', why: 'ความหวานของข้าวคู่กับความเค็มนัวของน้ำพริก แบบที่ข้าวเหนียวทำในทุกคำ' },
    ],
  },
  {
    id: 'tom-saep',
    name: 'ต้มแซ่บ',
    photo: 'tom-saep',
    taste: ['เผ็ด', 'เปรี้ยว', 'ร้อน'],
    note: 'น้ำใส รสจัด หอมข่าตะไคร้ ใบมะกรูด และพริกแห้งคั่ว',
    pairs: [
      { product: 'lemongrass-pandan-soda', why: 'สมุนไพรชุดเดียวกับในหม้อ แต่มาแบบเย็นและซ่า' },
      { product: 'sato-bottle-ferment', why: 'ฟองและความเย็นตัดกับน้ำซุปร้อนและเผ็ด' },
    ],
  },
  {
    id: 'khao-niao-mamuang',
    name: 'ข้าวเหนียวมะม่วง',
    photo: 'khao-niao-mamuang',
    taste: ['หวาน', 'มันกะทิ'],
    note: 'ของหวานปิดมื้อ มะม่วงสุกกับข้าวเหนียวมูน',
    pairs: [
      { product: 'germinated-rice-drink', why: 'ข้าวคู่ข้าว รสหวานอ่อนไม่แย่งความหวานของมะม่วง' },
      { product: 'sato-mak-mao', why: 'ความเปรี้ยวฝาดช่วยตัดความหวานมันของกะทิ' },
    ],
  },
]

/** Flavour principles shown above the pairing picker */
export const PRINCIPLES = [
  { title: 'เผ็ดต้องพัก', text: 'ความหวานเล็กน้อยช่วยให้ลิ้นหายร้อน คนอีสานจึงกินข้าวเหนียวคู่ส้มตำ' },
  { title: 'เปรี้ยวรับเปรี้ยว', text: 'จานที่เปรี้ยวมะนาวหรือเปรี้ยวหมัก จะไปด้วยกันได้ดีกับเครื่องดื่มที่เปรี้ยวในระดับใกล้กัน' },
  { title: 'ฟองล้างมัน', text: 'ความซ่าช่วยล้างไขมันจากหนังไก่ย่างและหมูย่างออกจากปาก' },
  { title: 'ข้าวคู่ข้าว', text: 'กลิ่นข้าวในเครื่องดื่มจับคู่กับข้าวคั่วและข้าวเหนียวในจานได้เป็นธรรมชาติ' },
]

/** The dishes with their English text laid over the Thai when the page is in English */
export function dishes(lang: Lang = 'th'): Dish[] {
  if (lang === 'th') return DISHES
  return DISHES.map((d) => {
    const en = DISHES_EN[d.id]
    if (!en) return d
    return { ...d, name: en.name, taste: en.taste, note: en.note, pairs: d.pairs.map((x) => ({ ...x, why: en.why[x.product] ?? x.why })) }
  })
}

export function principles(lang: Lang = 'th'): { title: string; text: string }[] {
  return lang === 'en' && PRINCIPLES_EN.length === PRINCIPLES.length ? PRINCIPLES_EN : PRINCIPLES
}
