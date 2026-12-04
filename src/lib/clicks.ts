/**
 * Outbound clicks to partners (UC09) and to the online shops (UC08), counted for the back office (UC13).
 * Anonymous by design: no visitor id, only what was clicked, when, and from which page. The mock-up keeps
 * them in this browser; swap `trackClick` for a call to a real endpoint when there is one.
 */
export type ClickKind = 'partner' | 'buy'

export interface Click {
  kind: ClickKind
  id: string
  at: string
  /** the page the click came from */
  from: string
  /** demo rows added from the back office */
  sample?: boolean
}

const KEY = 'waanjai.clicks'
const MAX = 5000

export function readClicks(): Click[] {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(list) ? (list as Click[]) : []
  } catch {
    return []
  }
}

export function writeClicks(list: Click[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(-MAX)))
  } catch {
    /* storage full or blocked: the count is lost, the link still opens */
  }
}

export function trackClick(kind: ClickKind, id: string, from: string) {
  writeClicks([...readClicks(), { kind, id, at: new Date().toISOString(), from }])
}

/** Clicks per id, optionally only those in the last `days` days */
export function countClicks(list: Click[], kind: ClickKind, days?: number, now = Date.now()): Map<string, number> {
  const since = days ? now - days * 86_400_000 : -Infinity
  const out = new Map<string, number>()
  for (const c of list) {
    if (c.kind !== kind || Date.parse(c.at) < since) continue
    out.set(c.id, (out.get(c.id) ?? 0) + 1)
  }
  return out
}
