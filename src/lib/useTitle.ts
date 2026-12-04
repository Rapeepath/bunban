import { useEffect } from 'react'
import { SITE } from '../data/site'
import { useLang } from './i18n'

/** Page title as "หน้า | บุญบ้านหวานใจ" (the English brand on English pages); null for the home page */
export function useTitle(title: string | null, description?: string) {
  const { lang } = useLang()
  useEffect(() => {
    const brand = lang === 'en' ? SITE.brandEn : SITE.brand
    const home = lang === 'en' ? `${brand}: Isan sticky-rice sato and alcohol-free drinks` : `${brand} สาโทข้าวเหนียวและเครื่องดื่มอีสาน`
    document.title = title ? `${title} | ${brand}` : home
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description, lang])
}
