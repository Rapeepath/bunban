import { useEffect } from 'react'
import { useLocation } from 'react-router'

export type ThemeId = '1' | '2' | '3'

export interface ThemeMeta {
  id: ThemeId
  path: `/${ThemeId}/`
  nameTh: string
  nameEn: string
  taglineTh: string
  taglineEn: string
  moodTh: string
  moodEn: string
  uiTraitsTh: string[]
  uiTraitsEn: string[]
  fontsTh: string
  fontsEn: string
  themeColor: string
  swatches: [string, string, string, string]
  khitWeft: string
  khitAccent: string
  heartColor: string
}

export const THEMES: Record<ThemeId, ThemeMeta> = {
  '1': {
    id: '1',
    path: '/1/',
    nameTh: 'แบบที่ 1 · แนวสีสันสดใส',
    nameEn: 'Theme 1 · Vibrant Festival',
    taglineTh: 'งานบุญขิดอีสาน · สนุก สดใส เข้าถึงง่าย',
    taglineEn: 'Lively, colorful & approachable contemporary Isan craft',
    moodTh: 'Hero และหัวหน้าเว็บสีครามเต็มกรอบ ปุ่มมนทรง pill แถบผ้าขิดอีสาน การ์ดมุมโค้งและป้ายลำดับทรงกลมสีสัน',
    moodEn: 'Bold indigo hero banners, woven khit borders, generous pill buttons, rounded cards, and colorful step badges.',
    uiTraitsTh: [
      'Header แบบแถบเดียวพร้อมแถบลายขิดอีสาน + ปุ่มทรง pill',
      'Hero และหัวเรื่องทุกหน้าเป็นแบนเนอร์สีครามเข้มเด่นชัด',
      'การ์ดมุมโค้งมนมีมิติเงา + ป้ายลำดับวงกลมสีชมพู/ขมิ้น/ใบตอง',
    ],
    uiTraitsEn: [
      'Single-row sticky bar with woven khit stripe & pill navigation',
      'Vibrant indigo hero stage & bold colored inner page banners',
      'Rounded elevated cards & colorful circular step markers',
    ],
    fontsTh: 'Chonburi + Anuphan',
    fontsEn: 'Chonburi + Anuphan',
    themeColor: '#1c2566',
    swatches: ['#1c2566', '#ee4d87', '#f5b421', '#2b774a'],
    khitWeft: 'var(--pink)',
    khitAccent: 'var(--turmeric)',
    heartColor: 'var(--pink)',
  },
  '2': {
    id: '2',
    path: '/2/',
    nameTh: 'แบบที่ 2 · แนวน่าเชื่อถือ ภูมิฐาน',
    nameEn: 'Theme 2 · Trustworthy Heritage',
    taglineTh: 'สถาบันคราฟต์ · สุขุม เป็นทางการ มีมาตรฐาน',
    taglineEn: 'Authoritative, trustworthy print-editorial craft identity',
    moodTh: 'Header จัดกลาง 2 ชั้นแบบหนังสือ/สถาบัน หน้ายืนยันอายุทรงใบรับรองทางการ ขอบคมเส้นคู่ ไม่มีเงาฟุ้ง',
    moodEn: 'Centered 2-tier masthead header, formal certificate age gate, double hairline rules, crisp corners, and matted frames.',
    uiTraitsTh: [
      'Header แบบ Masthead 2 ชั้นจัดกลาง (ตราแบรนด์บน + เมนูแถวล่าง)',
      'หน้ายืนยันอายุทรงใบรับรองทางการ + หัวหน้าเว็บแบ่ง 2 คอลัมน์เส้นคู่',
      'การ์ดขอบคมแบบสิ่งพิมพ์ (ไม่มีเงา) + เลขลำดับ 01 / 02 / 03',
    ],
    uiTraitsEn: [
      'Centered 2-tier institutional masthead with double rules',
      'Formal certificate age gate & split monograph page headers',
      'Zero-shadow sharp editorial frames & tabular 01 / 02 / 03 steps',
    ],
    fontsTh: 'Trirong (มีหัว ภูมิฐาน) + Sarabun',
    fontsEn: 'Trirong + Sarabun',
    themeColor: '#163327',
    swatches: ['#163327', '#84371d', '#c49238', '#f4efe4'],
    khitWeft: '#c49238',
    khitAccent: '#d3c8b4',
    heartColor: '#c49238',
  },
  '3': {
    id: '3',
    path: '/3/',
    nameTh: 'แบบที่ 3 · แนวหรูหรามินิมอล',
    nameEn: 'Theme 3 · Minimal Dark Gallery',
    taglineTh: 'แกลเลอรีห้องชิมยามค่ำ · พรีเมียม น้อยแต่มาก',
    taglineEn: 'Sleek nocturnal hospitality, centered hero & Bento showcase',
    moodTh: 'Header กระจกมืดโปร่งแสง Hero จัดกลางพร้อมภาพจอกว้าง 21:9 การ์ดแบบ Bento เน้นชิ้นแรกเด่น + เส้นทองเรืองอ่อน',
    moodEn: 'Translucent dark-glass header, centered widescreen 21:9 hero, asymmetric Bento showcase grids, and minimal gold accents.',
    uiTraitsTh: [
      'Header กระจกมืดโปร่งแสง (Glassmorphism) + เส้นทองใต้เมนู',
      'Hero จัดกลางพาดหัวใหญ่ + กรอบภาพจอกว้าง 21:9 เต็มจอ',
      'เลย์เอาต์แบบ Bento (การ์ดแรกขยายเด่นแนวนอน) + เส้นไทม์ไลน์จุดทอง',
    ],
    uiTraitsEn: [
      'Frosted dark-glass sticky header with crisp gold active underline',
      'Centered cinematic headline above a full-width 21:9 gallery frame',
      'Asymmetric Bento grids (featured top card) & glowing rail steps',
    ],
    fontsTh: 'Pridi + IBM Plex Sans Thai',
    fontsEn: 'Pridi + IBM Plex Sans Thai',
    themeColor: '#0f0c17',
    swatches: ['#0f0c17', '#e8b84b', '#d95b82', '#251e38'],
    khitWeft: '#e8b84b',
    khitAccent: '#d95b82',
    heartColor: '#e8b84b',
  },
}

export const THEME_LIST: ThemeMeta[] = [THEMES['1'], THEMES['2'], THEMES['3']]

/** Extract theme prefix ('1' | '2' | '3') from a pathname, or null if none */
export function themeOf(pathname: string): ThemeId | null {
  const m = pathname.match(/^\/([123])(\/|$)/)
  return m ? (m[1] as ThemeId) : null
}

/** Remove leading /1, /2, /3 prefix from a pathname */
export function stripTheme(pathname: string): string {
  const m = pathname.match(/^\/[123](\/.*|$)/)
  if (!m) return pathname
  return m[1] || '/'
}

/** Replace or prepend a theme prefix on any pathname while keeping the same route & language */
export function withTheme(pathname: string, theme: ThemeId): string {
  const rest = stripTheme(pathname)
  if (rest === '/') return `/${theme}/`
  return `/${theme}${rest.startsWith('/') ? rest : '/' + rest}`
}

export function useTheme(): ThemeMeta {
  const { pathname } = useLocation()
  const id = themeOf(pathname) ?? '1'
  return THEMES[id]
}

export function useSyncThemeAttribute(explicit?: ThemeId | 'portal') {
  const { pathname } = useLocation()
  const attr = explicit ?? themeOf(pathname) ?? '1'
  useEffect(() => {
    document.documentElement.dataset.theme = attr
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta && (attr === '1' || attr === '2' || attr === '3')) {
      meta.setAttribute('content', THEMES[attr].themeColor)
    }
  }, [attr])
}
