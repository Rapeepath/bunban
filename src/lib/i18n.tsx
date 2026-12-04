import { useMemo, type ComponentProps } from 'react'
import { Link as RouterLink, NavLink as RouterNavLink, useLocation } from 'react-router'

/**
 * Two site languages (UC03). Thai lives at the root, English under /en, so every page has its own
 * address in each language and the switch keeps the visitor on the same page.
 */
export type Lang = 'th' | 'en'

export function langOf(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'th'
}

/** '/en/products' → '/products' */
export function stripLang(pathname: string): string {
  return langOf(pathname) === 'en' ? pathname.slice(3) || '/' : pathname
}

/** '/products' → '/en/products' in English. Relative paths, hashes and full URLs pass through. */
export function localize(path: string, lang: Lang): string {
  if (lang === 'th' || !path.startsWith('/')) return path
  if (path === '/') return '/en'
  if (path.startsWith('/?') || path.startsWith('/#')) return '/en' + path.slice(1)
  return '/en' + path
}

export interface LangValue {
  lang: Lang
  /** pick the copy for the current language */
  t: <T>(th: T, en: T) => T
  /** pick from a { th, en } record */
  pick: <T>(v: { th: T; en: T }) => T
  /** a site path in the current language */
  to: (path: string) => string
  /** BCP 47 locale for Intl formatting */
  locale: 'th-TH' | 'en-GB'
}

export function useLang(): LangValue {
  const { pathname } = useLocation()
  const lang = langOf(pathname)
  return useMemo<LangValue>(
    () => ({
      lang,
      t: (th, en) => (lang === 'en' ? en : th),
      pick: (v) => v[lang],
      to: (path) => localize(path, lang),
      locale: lang === 'en' ? 'en-GB' : 'th-TH',
    }),
    [lang],
  )
}

/** The same page in the other language, keeping the query and the hash */
export function useOtherLanguage(): { lang: Lang; href: string } {
  const { pathname, search, hash } = useLocation()
  const other: Lang = langOf(pathname) === 'en' ? 'th' : 'en'
  return { lang: other, href: localize(stripLang(pathname), other) + search + hash }
}

/** react-router's Link, with site paths kept in the current language */
export function Link({ to, ...rest }: ComponentProps<typeof RouterLink>) {
  const { to: local } = useLang()
  return <RouterLink to={typeof to === 'string' ? local(to) : to} {...rest} />
}

export function NavLink({ to, ...rest }: ComponentProps<typeof RouterNavLink>) {
  const { to: local } = useLang()
  return <RouterNavLink to={typeof to === 'string' ? local(to) : to} {...rest} />
}
