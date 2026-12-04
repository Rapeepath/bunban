import { WARNINGS, WARNINGS_EN, WARNING_HOTLINE, WARNING_HOTLINE_EN } from '../data/site'
import { useLang } from '../lib/i18n'

/**
 * The statutory warning shown wherever the sato appears: white on black, one of the three official
 * messages (picked per page so all three are seen across the site) and the complaints hotline. The law
 * prescribes the Thai wording, so it stays in Thai on English pages too, with a smaller translation under it.
 */
export function Warning({ index = 0, compact = false }: { index?: number; compact?: boolean }) {
  const { lang, t } = useLang()
  const i = Math.abs(index) % WARNINGS.length
  const en = lang === 'en'
  return (
    <aside className={compact ? 'warning warning--compact' : 'warning'} aria-label={t('คำเตือน', 'Warning')}>
      <p className="warning__text" lang={en ? 'th' : undefined}>
        {WARNINGS[i]}
      </p>
      <p className="warning__line" lang={en ? 'th' : undefined}>
        {WARNING_HOTLINE}
      </p>
      {en && (
        <p className="warning__line warning__en" lang="en">
          {WARNINGS_EN[i]}. {WARNING_HOTLINE_EN}
        </p>
      )}
    </aside>
  )
}
