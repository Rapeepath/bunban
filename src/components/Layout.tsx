import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link as RouterLink, Outlet, useLocation } from 'react-router'
import { ChevronRight, GlassWater, House, MapPin, Menu, MessageCircle, Newspaper, Phone, X } from 'lucide-react'
import { OFFICE } from '../data/locations'
import { NAV, SITE } from '../data/site'
import { useAudience } from '../lib/audience'
import { useConsent } from '../lib/consent'
import { Link, NavLink, localize, stripLang, useLang } from '../lib/i18n'
import { tie } from '../lib/tie'
import { AgeGate } from './AgeGate'
import { CookieBanner, CookieSettings } from './Cookies'
import { KhitBand } from './Khit'
import { Logo } from './Logo'
import { FacebookIcon, InstagramIcon, LineIcon } from './SocialIcons'
import { Warning } from './Warning'
import './Layout.css'

function useScrollOnNavigate() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
}

/** The page's language on <html>, so screen readers and browsers read Thai as Thai and English as English */
function useDocumentLang() {
  const { lang } = useLang()
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
}

/** ไทย | EN, each pointing at the same page in that language (UC03) */
function LangSwitch() {
  const { lang } = useLang()
  const { pathname, search, hash } = useLocation()
  const base = stripLang(pathname)
  return (
    <div className="lang-switch" role="group" aria-label={lang === 'en' ? 'Language' : 'ภาษา'}>
      <RouterLink to={localize(base, 'th') + search + hash} lang="th" hrefLang="th" aria-current={lang === 'th' ? 'true' : undefined}>
        ไทย
      </RouterLink>
      <RouterLink to={localize(base, 'en') + search + hash} lang="en" hrefLang="en" aria-current={lang === 'en' ? 'true' : undefined} title="English">
        EN
      </RouterLink>
    </div>
  )
}

/**
 * How many menu items fit in the header from the left, so the rest can wait behind the menu button
 * ("priority+" menu). Widths come from an invisible copy of the whole menu, so items that are hidden
 * can still be measured; the count updates whenever the space changes.
 */
function useMenuFit(nav: React.RefObject<HTMLElement | null>, ghost: React.RefObject<HTMLUListElement | null>, lang: string) {
  const [fit, setFit] = useState(NAV.length)
  useLayoutEffect(() => {
    const box = nav.current
    const copy = ghost.current
    if (!box || !copy || typeof ResizeObserver === 'undefined') return
    const measure = () => {
      const room = box.clientWidth
      const gap = parseFloat(getComputedStyle(copy).columnGap) || 0
      let used = 0
      let n = 0
      for (const li of Array.from(copy.children)) {
        const w = li.getBoundingClientRect().width
        if (used + (n ? gap : 0) + w > room) break
        used += (n ? gap : 0) + w
        n++
      }
      setFit(n)
    }
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(box)
    document.fonts?.ready.then(measure)
    return () => watch.disconnect()
  }, [nav, ghost, lang])
  return fit
}

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { lang, t, pick } = useLang()
  const menuBtn = useRef<HTMLButtonElement>(null)
  const navBox = useRef<HTMLElement>(null)
  const navCopy = useRef<HTMLUListElement>(null)
  const fit = useMenuFit(navBox, navCopy, lang)
  const more = fit < NAV.length

  useEffect(() => setOpen(false), [pathname])
  // everything fits again on a wide screen: nothing left to show behind the button
  useEffect(() => {
    if (!more && window.matchMedia?.('(min-width: 761px)').matches) setOpen(false)
  }, [more])
  // the open menu covers the page, so the page behind it shouldn't scroll
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    return () => document.documentElement.classList.remove('menu-open')
  }, [open])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuBtn.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className={more ? 'site-header site-header--more' : 'site-header'}>
        <div className="site-header__bar wrap">
          <Link to="/" className="site-header__logo" aria-label={t(`${SITE.brand} หน้าแรก`, `${SITE.brandEn} home`)}>
            <Logo />
          </Link>
          <nav ref={navBox} className="site-nav" aria-label={t('เมนูหลัก', 'Main menu')}>
            <ul>
              {NAV.slice(0, fit).map((n) => (
                <li key={n.to}>
                  <NavLink to={n.to}>{pick(n)}</NavLink>
                </li>
              ))}
            </ul>
            <div className="site-nav__measure" aria-hidden="true">
              <ul ref={navCopy} className="site-nav__ruler">
                {NAV.map((n) => (
                  <li key={n.to}>
                    <span>{pick(n)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <LangSwitch />
          <a className="btn btn--line btn--small site-header__line" href={SITE.lineUrl} target="_blank" rel="noopener noreferrer">
            <LineIcon />
            <span className="site-header__line-text">{t('แอด LINE', 'LINE')}</span>
            <span className="sr-only"> {t('(เปิดหน้าต่างใหม่)', '(opens in a new window)')}</span>
          </a>
          <button
            ref={menuBtn}
            type="button"
            className="site-header__menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span>{open ? t('ปิด', 'Close') : t('เมนู', 'Menu')}</span>
          </button>
        </div>
      </header>
      {/* outside <header>: its backdrop blur would trap this fixed sheet inside the header box */}
      <nav id="mobile-nav" className="mobile-nav" aria-label={t('เมนูหลัก', 'Main menu')} hidden={!open}>
        <div className="wrap mobile-nav__inner">
          <ul className="mobile-nav__list">
            <li>
              <NavLink to="/" end>
                {t('หน้าแรก', 'Home')}
                <ChevronRight aria-hidden="true" />
              </NavLink>
            </li>
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to}>
                  {pick(n)}
                  <ChevronRight aria-hidden="true" />
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mobile-nav__quick">
            <a className="btn btn--line mobile-nav__line" href={SITE.lineUrl} target="_blank" rel="noopener noreferrer">
              <LineIcon /> {t(`แอด LINE ${SITE.lineId}`, `Add us on LINE ${SITE.lineId}`)}
              <span className="sr-only"> {t('(เปิดหน้าต่างใหม่)', '(opens in a new window)')}</span>
            </a>
            <a className="btn btn--ghost mobile-nav__call" href={SITE.phoneHref}>
              <Phone aria-hidden="true" /> {t(`โทร ${SITE.phone}`, `Call ${SITE.phone}`)}
            </a>
            <p className="mobile-nav__lang">
              <span>{t('ภาษา', 'Language')}</span>
              <LangSwitch />
            </p>
            <ul className="mobile-nav__social" aria-label={t('ติดตาม', 'Follow us')}>
              <li>
                <a href={SITE.facebook.url} target="_blank" rel="noopener noreferrer">
                  <FacebookIcon /> Facebook
                </a>
              </li>
              <li>
                <a href={SITE.instagram.url} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon /> Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}

/**
 * Phones only: the five places people go most, in thumb reach at the bottom of the screen. It hides
 * while someone is typing, so it never sits on top of a form field above the on-screen keyboard.
 */
function TabBar() {
  const { t } = useLang()
  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && (el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || (el.tagName === 'INPUT' && !['checkbox', 'radio', 'button', 'submit'].includes((el as HTMLInputElement).type)))
    const onIn = (e: FocusEvent) => isField(e.target) && document.documentElement.classList.add('typing')
    const onOut = () => document.documentElement.classList.remove('typing')
    document.addEventListener('focusin', onIn)
    document.addEventListener('focusout', onOut)
    return () => {
      document.removeEventListener('focusin', onIn)
      document.removeEventListener('focusout', onOut)
      onOut()
    }
  }, [])
  const tabs = [
    { to: '/', end: true, icon: <House aria-hidden="true" />, label: t('หน้าแรก', 'Home') },
    { to: '/products', icon: <GlassWater aria-hidden="true" />, label: t('ผลิตภัณฑ์', 'Products') },
    { to: '/locations', icon: <MapPin aria-hidden="true" />, label: t('หาซื้อ', 'Shops') },
    { to: '/articles', icon: <Newspaper aria-hidden="true" />, label: t('ข่าวสาร', 'News') },
    { to: '/contact', icon: <MessageCircle aria-hidden="true" />, label: t('ติดต่อ', 'Contact') },
  ]
  return (
    <nav className="tabbar" aria-label={t('ทางลัด', 'Shortcuts')}>
      <ul>
        {tabs.map((x) => (
          <li key={x.to}>
            <NavLink to={x.to} end={x.end}>
              <span className="tabbar__icon">{x.icon}</span>
              <span>{x.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Footer() {
  const { audience, isAdult, reset } = useAudience()
  const { openSettings } = useConsent()
  const { lang, t, pick } = useLang()
  const year = new Date().getFullYear() + (lang === 'th' ? 543 : 0)
  return (
    <footer className="site-footer">
      <KhitBand motifs={['diamond', 'flower', 'heart', 'flower']} cell={5} />
      <div className="wrap site-footer__grid">
        <div className="site-footer__about">
          <Logo tone="light" />
          <p>
            {t(
              tie('สาโทข้าวเหนียวจากขอนแก่น เครื่องดื่มทุ่งหอมที่ไม่มีแอลกอฮอล์ และเรื่องเล่าอีสานที่อยากให้เพื่อนเล่าต่อ'),
              'Sticky-rice sato from Khon Kaen, alcohol-free Thung Hom drinks, and Isan stories worth passing on to a friend.',
            )}
          </p>
        </div>
        <nav aria-label={t('เมนูท้ายเว็บ', 'Footer menu')}>
          <h2 className="site-footer__h">{t('เมนู', 'Menu')}</h2>
          <ul>
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{pick(n)}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="site-footer__h">{t('ติดต่อ', 'Contact')}</h2>
          <ul>
            <li>
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>LINE {SITE.lineId}</li>
            <li>{pick(OFFICE.address)}</li>
          </ul>
        </div>
        <div>
          <h2 className="site-footer__h">{t('ติดตาม', 'Follow')}</h2>
          <ul className="site-footer__social">
            <li>
              <a href={SITE.facebook.url} target="_blank" rel="noopener noreferrer">
                <FacebookIcon /> Facebook
              </a>
            </li>
            <li>
              <a href={SITE.instagram.url} target="_blank" rel="noopener noreferrer">
                <InstagramIcon /> Instagram
              </a>
            </li>
            <li>
              <a href={SITE.lineUrl} target="_blank" rel="noopener noreferrer">
                <LineIcon /> LINE OA
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap site-footer__legal">
        {isAdult && <Warning index={2} compact />}
        <p className="site-footer__mode">
          {audience === 'adult' && t('กำลังแสดงทุกหมวด สำหรับผู้มีอายุ 20 ปีขึ้นไป', 'Showing everything, for visitors aged 20 and over.')}
          {audience === 'minor' && t('กำลังแสดงเฉพาะเครื่องดื่มไม่มีแอลกอฮอล์และของที่ระลึก', 'Showing alcohol-free drinks and merchandise only.')}
          {audience && (
            <>
              {' '}
              <button type="button" className="linklike" onClick={reset}>
                {t('ยืนยันอายุใหม่', 'Confirm your age again')}
              </button>
            </>
          )}
        </p>
        <ul className="site-footer__links">
          <li>
            <Link to="/privacy">{t('นโยบายความเป็นส่วนตัว', 'Privacy policy')}</Link>
          </li>
          <li>
            <button type="button" className="linklike" onClick={openSettings}>
              {t('ตั้งค่าคุกกี้', 'Cookie settings')}
            </button>
          </li>
          <li>
            <Link to="/partners#apply">{t('สมัครเป็นพาร์ทเนอร์', 'Become a partner')}</Link>
          </li>
        </ul>
        <p className="site-footer__copy">
          {t(
            `© ${year} ${SITE.company} ไม่จำหน่ายเครื่องดื่มแอลกอฮอล์ผ่านช่องทางออนไลน์ และไม่จำหน่ายให้ผู้มีอายุต่ำกว่า 20 ปี`,
            `© ${year} ${SITE.companyEn} We do not sell alcohol online or to anyone under 20.`,
          )}
        </p>
        {SITE.sampleContent && (
          <p className="site-footer__sample">
            {t(
              'เว็บต้นแบบ: ข้อมูลสินค้า สาขา ที่อยู่ เบอร์โทร พาร์ทเนอร์ และผลงานเป็นข้อมูลตัวอย่าง ภาพถ่ายจาก Wikimedia Commons',
              'Prototype site: products, branches, addresses, phone numbers, partners and past work are sample content. Photos from Wikimedia Commons.',
            )}{' '}
            <Link to="/privacy#credits">{t('ดูเครดิตภาพ', 'Photo credits')}</Link>
          </p>
        )}
      </div>
    </footer>
  )
}

export function Layout() {
  useScrollOnNavigate()
  useDocumentLang()
  const { t } = useLang()
  return (
    <>
      <a className="skip-link" href="#main">
        {t('ข้ามไปยังเนื้อหา', 'Skip to content')}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <TabBar />
      <AgeGate />
      <CookieBanner />
      <CookieSettings />
    </>
  )
}
