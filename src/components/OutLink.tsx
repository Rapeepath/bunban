import type { ReactNode } from 'react'
import { useLocation } from 'react-router'
import { trackClick, type ClickKind } from '../lib/clicks'
import { useLang } from '../lib/i18n'

/**
 * A link that leaves the site in a new tab. With `track`, the click is counted for the back office
 * (partner clicks for UC13, shop clicks for UC08); middle-clicks count too.
 */
export function OutLink({
  href,
  track,
  className,
  children,
}: {
  href: string
  track?: { kind: ClickKind; id: string }
  className?: string
  children: ReactNode
}) {
  const { t } = useLang()
  const { pathname } = useLocation()
  const count = () => track && trackClick(track.kind, track.id, pathname)
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={count}
      onAuxClick={(e) => e.button === 1 && count()}
    >
      {children}
      <span className="sr-only"> {t('(เปิดหน้าต่างใหม่)', '(opens in a new window)')}</span>
    </a>
  )
}
