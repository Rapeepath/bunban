import type { Lang } from './i18n'

/**
 * The forms are a mock-up: a submission is kept in this browser's storage only, so the flow can be
 * demonstrated end to end without a server, and the back office (UC13) reads the same list. Swap
 * `submit` for a real endpoint when the company has one.
 */
export type FormKind = 'contact' | 'catering' | 'partner'

export interface Submission {
  id: string
  kind: FormKind
  at: string
  fields: Record<string, string>
  marketingOptIn: boolean
  /** the language the form was filled in */
  lang?: Lang
  /** set by the back office once someone has replied */
  handled?: boolean
  /** demo rows added from the back office */
  sample?: boolean
}

const KEY = 'waanjai.inbox'
const MAX = 200

export function readInbox(): Submission[] {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(list) ? (list as Submission[]) : []
  } catch {
    return []
  }
}

export function writeInbox(list: Submission[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(-MAX)))
  } catch {
    /* ignore */
  }
}

export function submit(kind: FormKind, fields: Record<string, string>, marketingOptIn: boolean, lang: Lang = 'th'): Submission {
  const entry: Submission = {
    id: `${kind}-${Date.now().toString(36)}`,
    kind,
    at: new Date().toISOString(),
    fields,
    marketingOptIn,
    lang,
  }
  writeInbox([...readInbox(), entry])
  return entry
}

/** A short reference the visitor can quote on LINE, e.g. "WJ-4F2K" */
export function reference(s: Submission): string {
  return 'WJ-' + s.id.split('-').pop()!.slice(-4).toUpperCase()
}
