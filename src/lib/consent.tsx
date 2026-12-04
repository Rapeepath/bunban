import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Bi } from './types'

/**
 * Cookie consent under the PDPA: strictly necessary storage is always on; everything else starts off
 * and only turns on by the visitor's own choice. Every decision is logged with its time so it can be shown
 * later, and the footer link reopens the settings so withdrawing is as easy as agreeing.
 */
export type ConsentCategory = 'analytics' | 'marketing' | 'external'
export type Choices = Record<ConsentCategory, boolean>

export const CONSENT_VERSION = 1
const KEY = 'waanjai.consent'
const LOG_KEY = 'waanjai.consent-log'

/** The consent categories in both site languages; the cookie settings and the privacy page show the same text */
export const CATEGORIES: { id: ConsentCategory | 'necessary'; name: Bi; text: Bi }[] = [
  {
    id: 'necessary',
    name: { th: 'จำเป็น', en: 'Necessary' },
    text: {
      th: 'จำคำตอบเรื่องอายุและการตั้งค่าคุกกี้นี้ไว้ในเครื่องของคุณ ปิดไม่ได้เพราะเว็บต้องใช้เพื่อแสดงเนื้อหาให้ถูกกลุ่ม',
      en: 'Remembers your age answer and these cookie settings on your device. They cannot be turned off, because the site needs them to show each visitor the right content.',
    },
  },
  {
    id: 'analytics',
    name: { th: 'วิเคราะห์การใช้งาน', en: 'Usage analytics' },
    text: {
      th: 'นับจำนวนผู้เข้าชมและหน้าที่คนอ่านมากที่สุด เพื่อปรับเนื้อหา ข้อมูลรวมไม่ระบุตัวตน',
      en: 'Counts visitors and the most-read pages so we can improve the content. The figures are combined and anonymous.',
    },
  },
  {
    id: 'marketing',
    name: { th: 'การตลาด', en: 'Marketing' },
    text: {
      th: 'ให้ Facebook และ LINE วัดผลโฆษณาของเรา และแสดงข่าวสารที่ตรงกับความสนใจ',
      en: 'Lets Facebook and LINE measure our adverts and show news that matches your interests.',
    },
  },
  {
    id: 'external',
    name: { th: 'เนื้อหาจากภายนอก', en: 'External content' },
    text: {
      th: 'แสดงแผนที่ Google Maps ในหน้าติดต่อเรา ผู้ให้บริการแผนที่อาจตั้งคุกกี้ของตัวเอง',
      en: 'Shows Google Maps on the contact page. The map provider may set its own cookies.',
    },
  },
]

export const NONE: Choices = { analytics: false, marketing: false, external: false }
export const ALL: Choices = { analytics: true, marketing: true, external: true }

interface Stored {
  version: number
  at: string
  choices: Choices
}

export interface LogEntry {
  at: string
  action: 'accept-all' | 'reject-all' | 'custom'
  choices: Choices
}

function read(): Stored | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const v = JSON.parse(raw) as Stored
    return v.version === CONSENT_VERSION ? v : null
  } catch {
    return null
  }
}

export function readLog(): LogEntry[] {
  try {
    return JSON.parse(localStorage.getItem(LOG_KEY) ?? '[]') as LogEntry[]
  } catch {
    return []
  }
}

interface ConsentValue {
  /** null until the visitor decides */
  choices: Choices | null
  decidedAt: string | null
  decide: (choices: Choices, action: LogEntry['action']) => void
  settingsOpen: boolean
  openSettings: () => void
  closeSettings: () => void
}

const Ctx = createContext<ConsentValue | null>(null)

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useState<Stored | null>(read)
  const [settingsOpen, setSettingsOpen] = useState(false)

  const decide = useCallback((choices: Choices, action: LogEntry['action']) => {
    const next: Stored = { version: CONSENT_VERSION, at: new Date().toISOString(), choices }
    setStored(next)
    setSettingsOpen(false)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
      const log = [...readLog(), { at: next.at, action, choices }].slice(-20)
      localStorage.setItem(LOG_KEY, JSON.stringify(log))
    } catch {
      /* ignore */
    }
  }, [])

  const value = useMemo<ConsentValue>(
    () => ({
      choices: stored?.choices ?? null,
      decidedAt: stored?.at ?? null,
      decide,
      settingsOpen,
      openSettings: () => setSettingsOpen(true),
      closeSettings: () => setSettingsOpen(false),
    }),
    [stored, decide, settingsOpen],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useConsent(): ConsentValue {
  const v = useContext(Ctx)
  if (!v) throw new Error('useConsent outside ConsentProvider')
  return v
}
