import { useEffect } from 'react'
import { useLang } from './i18n'

/** Page title in Thai or English, matching the demo prototype convention */
export function useTitle(title: string | null) {
  const { lang } = useLang()
  useEffect(() => {
    const suffix = lang === 'en' ? 'Boon Baan Waanjai · Prototype' : 'บุญบ้านหวานใจ · แบบเดโมแนว C'
    document.title = title ? `${title} | ${suffix}` : suffix
  }, [title, lang])
}
