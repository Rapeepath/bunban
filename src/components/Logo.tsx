import { useLang } from '../lib/i18n'
import { KhitMotif } from './Khit'

/** Wordmark: a woven heart (หวานใจ, "sweetheart") beside the name, บุญบ้าน set small above หวานใจ */
export function Logo({ tone = 'ink' }: { tone?: 'ink' | 'light' }) {
  const { t } = useLang()
  return (
    <span className={`logo logo--${tone}`}>
      <KhitMotif name="heart" size={26} color="var(--pink)" className="logo__heart" />
      <span className="logo__text">
        <span className="logo__sub">{t('บุญบ้าน', 'Boon Baan')}</span>{' '}
        {/* the space keeps "Boon Baan Waanjai" one phrase for screen readers; the grid ignores it */}
        <span className="logo__name">{t('หวานใจ', 'Waanjai')}</span>
      </span>
    </span>
  )
}
