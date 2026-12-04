import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Audience } from './types'

const KEY = 'waanjai.age'
/** Ask again after this many days, so a shared device doesn't keep someone else's answer forever */
const TTL_DAYS = 30
export const LEGAL_AGE = 20

interface Stored {
  status: Audience
  at: string
}

function read(): Audience | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const v = JSON.parse(raw) as Stored
    if (v.status !== 'adult' && v.status !== 'minor') return null
    const age = (Date.now() - Date.parse(v.at)) / 86_400_000
    if (!(age >= 0 && age < TTL_DAYS)) return null
    return v.status
  } catch {
    return null
  }
}

/**
 * Whole years between a birth date and today. Month is 1–12. Thai law counts 20 ปีบริบูรณ์, so the
 * birthday itself has to have passed.
 */
export function ageOn(birth: { year: number; month: number; day: number }, today = new Date()): number {
  let age = today.getFullYear() - birth.year
  const m = today.getMonth() + 1
  if (m < birth.month || (m === birth.month && today.getDate() < birth.day)) age--
  return age
}

/** Visitors type a Buddhist-era year, as Thai forms do; accept a Gregorian one too */
export function toGregorian(year: number): number {
  return year > 2400 ? year - 543 : year
}

interface AudienceValue {
  audience: Audience | null
  isAdult: boolean
  setAudience: (a: Audience) => void
  /** forget the answer and ask again */
  reset: () => void
}

const Ctx = createContext<AudienceValue | null>(null)

export function AudienceProvider({ children, initial }: { children: ReactNode; initial?: Audience | null }) {
  const [audience, setState] = useState<Audience | null>(() => (initial !== undefined ? initial : read()))

  const setAudience = useCallback((a: Audience) => {
    setState(a)
    try {
      // Only the outcome is kept, never the birth date (PDPA: collect no more than needed)
      localStorage.setItem(KEY, JSON.stringify({ status: a, at: new Date().toISOString() } satisfies Stored))
    } catch {
      /* private mode: the answer lasts for this visit */
    }
  }, [])

  const reset = useCallback(() => {
    setState(null)
    try {
      localStorage.removeItem(KEY)
    } catch {
      /* ignore */
    }
  }, [])

  const value = useMemo(() => ({ audience, isAdult: audience === 'adult', setAudience, reset }), [audience, setAudience, reset])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAudience(): AudienceValue {
  const v = useContext(Ctx)
  if (!v) throw new Error('useAudience outside AudienceProvider')
  return v
}
