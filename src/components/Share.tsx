import { useState } from 'react'
import { Link2, Check } from 'lucide-react'
import { stripLang, useLang } from '../lib/i18n'
import { shareLinks } from '../lib/share'

/**
 * "แชร์ให้เสี่ยว": pass a page on to a friend. Shown only on pages with no alcohol content, so nobody is
 * asked to repost anything about the sato. English pages share the English address.
 */
export function Share({ title, path }: { title: string; path: string }) {
  const { t, to } = useLang()
  const [copied, setCopied] = useState(false)
  const local = to(stripLang(path))
  const url = typeof window === 'undefined' ? local : new URL(local, window.location.origin).href
  const links = shareLinks(url, title)
  const newWindow = t(' (เปิดหน้าต่างใหม่)', ' (opens in a new window)')

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      /* clipboard blocked: the visitor can still use the address bar */
    }
  }

  return (
    <div className="share">
      <p className="share__title">{t('แชร์ให้เสี่ยว', 'Share with a friend')}</p>
      <div className="share__row">
        <a className="share__btn share__btn--line" href={links.line} target="_blank" rel="noopener noreferrer">
          LINE<span className="sr-only">{newWindow}</span>
        </a>
        <a className="share__btn share__btn--fb" href={links.facebook} target="_blank" rel="noopener noreferrer">
          Facebook<span className="sr-only">{newWindow}</span>
        </a>
        <button type="button" className="share__btn" onClick={copy}>
          {copied ? <Check aria-hidden="true" /> : <Link2 aria-hidden="true" />}
          {copied ? t('คัดลอกลิงก์แล้ว', 'Link copied') : t('คัดลอกลิงก์', 'Copy link')}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {copied ? t('คัดลอกลิงก์แล้ว', 'Link copied') : ''}
      </p>
    </div>
  )
}
