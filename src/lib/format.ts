import type { Lang } from './i18n'

const LOCALE: Record<Lang, string> = { th: 'th-TH', en: 'en-GB' }
const at = (iso: string) => new Date(iso + (iso.length === 10 ? 'T12:00:00+07:00' : ''))

/** "1 สิงหาคม 2569" in Thai (the th-TH locale counts years in the Buddhist era), "1 August 2026" in English */
export function fullDate(iso: string, lang: Lang = 'th'): string {
  return new Intl.DateTimeFormat(LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Bangkok' }).format(at(iso))
}

/** Thai long date, for the Thai-only back office */
export const thaiDate = (iso: string) => fullDate(iso, 'th')

/** Day and short month for date badges: { day: '1', month: 'ส.ค.' } */
export function dateBadge(iso: string, lang: Lang = 'th'): { day: string; month: string } {
  const parts = new Intl.DateTimeFormat(LOCALE[lang], { day: 'numeric', month: 'short', timeZone: 'Asia/Bangkok' }).formatToParts(at(iso))
  return {
    day: parts.find((p) => p.type === 'day')?.value ?? '',
    month: parts.find((p) => p.type === 'month')?.value ?? '',
  }
}

/** Time of day, "14:05" */
export function clock(iso: string, lang: Lang = 'th'): string {
  return new Date(iso).toLocaleTimeString(LOCALE[lang], { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Bangkok' })
}

/** A year as visitors read it: Buddhist era in Thai, Common Era in English */
export function yearOf(gregorian: number, lang: Lang = 'th'): number {
  return lang === 'th' ? gregorian + 543 : gregorian
}

export function ml(volume?: number, lang: Lang = 'th'): string {
  if (!volume) return ''
  return lang === 'en' ? `${volume.toLocaleString('en-GB')} ml` : `${volume.toLocaleString('th-TH')} มล.`
}
