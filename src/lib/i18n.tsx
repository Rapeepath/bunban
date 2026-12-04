import { useMemo, type ComponentProps } from 'react'
import { Link as RouterLink, NavLink as RouterNavLink, useLocation } from 'react-router'
import { stripTheme, themeOf, type ThemeId } from './theme'

/**
 * Two site languages (UC03 / J1), compatible with optional /1, /2, /3 theme prefixes.
 * Thai lives at the root of the theme (/1/story/), English under /en (/1/en/story/).
 */
export type Lang = 'th' | 'en'

export function langOf(pathname: string): Lang {
  const clean = stripTheme(pathname)
  return clean === '/en' || clean.startsWith('/en/') ? 'en' : 'th'
}

/** '/en/products' → '/products', '/2/en/products' → '/2/products' */
export function stripLang(pathname: string): string {
  const theme = themeOf(pathname)
  const clean = stripTheme(pathname)
  const withoutEn = langOf(clean) === 'en' ? clean.slice(3) || '/' : clean
  if (!theme) return withoutEn
  return withoutEn === '/' ? `/${theme}/` : `/${theme}${withoutEn}`
}

/** '/products' → '/en/products' in English. Relative paths, hashes and full URLs pass through. */
export function localize(path: string, lang: Lang, theme?: ThemeId | null): string {
  if (!path.startsWith('/')) return path
  const existingTheme = themeOf(path)
  const activeTheme = theme !== undefined ? theme : existingTheme
  const clean = stripTheme(path)
  const base = langOf(clean) === 'en' ? clean.slice(3) || '/' : clean

  let localized: string
  if (lang === 'th') {
    localized = base
  } else if (base === '/') {
    localized = '/en'
  } else if (base.startsWith('/?') || base.startsWith('/#')) {
    localized = '/en' + base.slice(1)
  } else {
    localized = '/en' + base
  }

  if (!activeTheme) return localized
  if (localized === '/') return `/${activeTheme}/`
  if (localized === '/en') return `/${activeTheme}/en/`
  return `/${activeTheme}${localized}`
}

export interface LangValue {
  lang: Lang
  theme: ThemeId | null
  /** pick the copy for the current language */
  t: <T>(th: T, en: T) => T
  /** pick from a { th, en } record */
  pick: <T>(v: { th: T; en: T }) => T
  /** a site path kept in the current theme and language */
  to: (path: string) => string
  /** BCP 47 locale for Intl formatting */
  locale: 'th-TH' | 'en-GB'
}

export function useLang(): LangValue {
  const { pathname } = useLocation()
  const lang = langOf(pathname)
  const theme = themeOf(pathname)
  return useMemo<LangValue>(
    () => ({
      lang,
      theme,
      t: (th, en) => (lang === 'en' ? en : th),
      pick: (v) => v[lang],
      to: (path) => localize(path, lang, theme),
      locale: lang === 'en' ? 'en-GB' : 'th-TH',
    }),
    [lang, theme],
  )
}

/** The same page in the other language, keeping the theme prefix, query and hash */
export function useOtherLanguage(): { lang: Lang; href: string } {
  const { pathname, search, hash } = useLocation()
  const theme = themeOf(pathname)
  const other: Lang = langOf(pathname) === 'en' ? 'th' : 'en'
  return { lang: other, href: localize(pathname, other, theme) + search + hash }
}

/** react-router's Link, with site paths kept in the current theme and language */
export function Link({ to, ...rest }: ComponentProps<typeof RouterLink>) {
  const { to: local } = useLang()
  return <RouterLink to={typeof to === 'string' ? local(to) : to} {...rest} />
}

export function NavLink({ to, ...rest }: ComponentProps<typeof RouterNavLink>) {
  const { to: local } = useLang()
  return <RouterNavLink to={typeof to === 'string' ? local(to) : to} {...rest} />
}
