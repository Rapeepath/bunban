import { useEffect, useRef, useState } from 'react'
import { Link as RouterLink, Navigate, Outlet, useLocation } from 'react-router'
import { GlassWater, House, MapPin, MessageCircle, Sparkles } from 'lucide-react'
import { saveAgeDestination, useAudience } from '../lib/audience'
import { useConsent } from '../lib/consent'
import { Link, NavLink, localize, useLang } from '../lib/i18n'
import { THEME_LIST, themeOf, useSyncThemeAttribute, useTheme, withTheme } from '../lib/theme'
import { CookieBanner, CookieSettings } from './Cookies'
import { KhitBand, KhitMotif } from './Khit'
import { Warning } from './Warning'

export const HEADER_NAV = [
  { to: '/home/', th: 'หน้าแรก', en: 'Home' },
  { to: '/products/', th: 'ผลิตภัณฑ์', en: 'Products' },
  { to: '/pairing/', th: 'จับคู่เครื่องดื่ม', en: 'Pairing' },
  { to: '/branches/', th: 'สาขา/จุดจำหน่าย', en: 'Branches' },
  { to: '/news/', th: 'บทความ/ข่าว', en: 'News' },
  { to: '/story/', th: 'เรื่องราวของเรา', en: 'Our Story' },
  { to: '/portfolio/', th: 'Portfolio', en: 'Portfolio' },
  { to: '/partners/', th: 'พาร์ทเนอร์', en: 'Partners' },
  { to: '/catering/', th: 'จัดเลี้ยง', en: 'Catering' },
  { to: '/contact/', th: 'ติดต่อเรา', en: 'Contact' },
] as const

export const FOOTER_NAV = [
  { to: '/home/', th: 'หน้าแรก', en: 'Home' },
  { to: '/products/', th: 'ผลิตภัณฑ์', en: 'Products' },
  { to: '/pairing/', th: 'จับคู่เครื่องดื่ม', en: 'Pairing' },
  { to: '/branches/', th: 'สาขา', en: 'Branches' },
  { to: '/news/', th: 'บทความ', en: 'News' },
  { to: '/story/', th: 'เรื่องราวของเรา', en: 'Our Story' },
  { to: '/portfolio/', th: 'Portfolio', en: 'Portfolio' },
  { to: '/partners/', th: 'พาร์ทเนอร์', en: 'Partners' },
  { to: '/catering/', th: 'จัดเลี้ยง', en: 'Catering' },
  { to: '/contact/', th: 'ติดต่อเรา', en: 'Contact' },
] as const

const KB_DEST_KEY = 'keyboardDestination'

export function markKeyboardNavigation(dest: string) {
  try {
    sessionStorage.setItem(KB_DEST_KEY, dest)
  } catch {
    /* ignore */
  }
}

export function LangSwitch() {
  const { lang } = useLang()
  const { pathname, search, hash } = useLocation()
  const activeTheme = themeOf(pathname)
  const thTarget = localize(pathname, 'th', activeTheme)
  const enTarget = localize(pathname, 'en', activeTheme)
  return (
    <div className="lang-switch" role="group" aria-label={lang === 'en' ? 'Language' : 'ภาษา'}>
      <RouterLink to={thTarget + search + hash} lang="th" hrefLang="th" aria-current={lang === 'th' ? 'true' : undefined}>
        ไทย
      </RouterLink>
      <RouterLink to={enTarget + search + hash} lang="en" hrefLang="en" aria-current={lang === 'en' ? 'true' : undefined} title="English">
        EN
      </RouterLink>
    </div>
  )
}

export function ThemeSwitcher() {
  const { pathname, search, hash } = useLocation()
  const { t } = useLang()
  const active = themeOf(pathname) ?? '1'
  return (
    <nav className="theme-switcher" aria-label={t('สลับธีมตัวอย่าง', 'Switch preview theme')}>
      <span className="theme-switcher__label">{t('เทียบธีม:', 'Theme:')}</span>
      {THEME_LIST.map((item) => (
        <RouterLink
          key={item.id}
          to={withTheme(pathname, item.id) + search + hash}
          aria-current={active === item.id ? 'true' : undefined}
        >
          <span className="theme-switcher__dot" style={{ background: item.swatches[0] }} aria-hidden="true" />
          <span>/{item.id}</span>
        </RouterLink>
      ))}
    </nav>
  )
}

function useDocumentLang() {
  const { lang } = useLang()
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
}

function useNavigationEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const link = target?.closest('a[href]') as HTMLAnchorElement | null
      if (
        event.key === 'Enter' &&
        link &&
        link.origin === location.origin &&
        !link.hash &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey &&
        !event.altKey
      ) {
        markKeyboardNavigation(link.pathname)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView()
        return
      }
    } else {
      window.scrollTo(0, 0)
    }

    let kbDest: string | null = null
    try {
      kbDest = sessionStorage.getItem(KB_DEST_KEY)
      sessionStorage.removeItem(KB_DEST_KEY)
    } catch {
      /* ignore */
    }
    const normalize = (p: string) => (p.endsWith('/') ? p : `${p}/`)
    if (kbDest === '*' || (kbDest && normalize(kbDest) === normalize(pathname))) {
      const heading = document.querySelector<HTMLElement>('main h1')
      if (heading) {
        if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1
        heading.focus()
      }
    }
  }, [pathname, hash])
}

export function DemoTopBar() {
  const { t } = useLang()
  const theme = useTheme()
  return (
    <>
      <a className="skip-link" href="#main">
        {t('ข้ามไปยังเนื้อหาหลัก', 'Skip to main content')}
      </a>
      <div className="demo-bar">
        <div className="container demo-bar__inner">
          <p className="demo-bar__text">
            {t(
              `${theme.nameTh} · โครงสร้างเดโมและรายการข้อมูลที่ขอจากบริษัท (A–K) ภาพและข้อความเป็นตัวอย่าง`,
              `${theme.nameEn} · Wireframe showing all client data slots (A–K). Sample placeholders only.`,
            )}
          </p>
          <ThemeSwitcher />
        </div>
      </div>
    </>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { t, pick } = useLang()
  const theme = useTheme()
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <div className="container head-row">
        <Link className="brand" to="/home/" aria-label={t('บุญบ้านหวานใจ ไปหน้าแรก', 'Boon Baan Waanjai home')}>
          <span className="brand-mark" aria-hidden="true">
            {theme.id === '1' ? (
              <KhitMotif name="heart" size={24} color={theme.heartColor} />
            ) : (
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '21px', lineHeight: 1, color: theme.heartColor }}>บ</span>
            )}
          </span>
          <span>
            <span className="brand-name">{t('บุญบ้านหวานใจ', 'Boon Baan Waanjai')}</span>
            <span className="brand-note">{t('ชื่อและโลโก้ตัวอย่าง [A1/A4] · แบบเดโม', 'Sample brand & logo [A1/A4] · Demo')}</span>
          </span>
        </Link>

        <nav className="primary-nav" id="primary-nav" aria-label={t('เมนูหลัก', 'Main menu')} data-open={String(open)} hidden={!open}>
          {HEADER_NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/home/'}>
              {pick(item)}
            </NavLink>
          ))}
        </nav>

        <div className="head-tools">
          <LangSwitch />
          <button
            ref={toggleRef}
            className="menu-toggle"
            id="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={t('เปิดเมนูหลัก', 'Open main menu')}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true">{t('เมนู', 'Menu')}</span>
            <span aria-hidden="true">{open ? '−' : '+'}</span>
          </button>
        </div>
      </div>
      {theme.id === '1' && (
        <KhitBand
          motifs={['diamond', 'flower', 'heart', 'flower']}
          weft={theme.khitWeft}
          accent={theme.khitAccent}
          cell={3}
          className="site-header__khit"
        />
      )}
    </header>
  )
}

function Footer() {
  const { audience, isAdult } = useAudience()
  const { openSettings } = useConsent()
  const { t, pick } = useLang()
  const theme = useTheme()

  return (
    <footer className="site-footer" id="site-footer">
      {theme.id === '1' && <KhitBand motifs={['diamond', 'flower', 'heart', 'flower']} weft={theme.khitWeft} accent={theme.khitAccent} cell={5} />}
      <div className="site-footer__inner">
        <div className="container footer-grid">
          <div>
            <h2 className="footer-title">{t('บุญบ้านหวานใจ', 'Boon Baan Waanjai')}</h2>
            <p className="footer-copy">
              {t(
                'ชื่อบริษัท (ไทย/อังกฤษ) [A1] · ที่อยู่ เบอร์โทร อีเมล เวลาทำการ [A2] · ลิงก์โซเชียล [A3] รอข้อมูลยืนยันจากบริษัท',
                'Official company/brand name (TH/EN) [A1] · Address, phone, email & hours [A2] · Social links [A3] awaiting confirmation.',
              )}
            </p>
            <div className="footer-social-tags" aria-label={t('ช่องทางโซเชียล (รอข้อมูลจริง)', 'Social channels (pending)')}>
              <span className="footer-pill">Facebook Page · รอลิงก์ [A3]</span>
              <span className="footer-pill">Instagram · รอลิงก์ [A3]</span>
              <span className="footer-pill">LINE OA · รอลิงก์ [A3]</span>
            </div>
          </div>
          <nav className="footer-nav" aria-label={t('ลิงก์ส่วนท้าย', 'Footer links')}>
            {FOOTER_NAV.map((item) => (
              <Link key={item.to} to={item.to}>
                {pick(item)}
              </Link>
            ))}
          </nav>

          {isAdult && (
            <div className="footer-warning">
              <p className="footer-warning__slot">
                {t('พื้นที่ข้อความคำเตือนตามกฎหมายเครื่องดื่มแอลกอฮอล์ (แสดงทุกหน้าสำหรับอายุ 20+) [K2]', 'Alcohol legal warning slot (shown on every page for 20+) [K2]')}
              </p>
              <Warning index={2} compact />
            </div>
          )}

          <div className="footer-contact">
            <div className="footer-legal-row">
              <span>
                {audience === 'adult'
                  ? t('สถานะปัจจุบัน: อายุ 20 ปีขึ้นไป (แสดงครบทุกหมวด)', 'Current mode: Aged 20+ (showing all categories)')
                  : t('สถานะปัจจุบัน: อายุต่ำกว่า 20 ปี (เฉพาะหมวดไม่มีแอลกอฮอล์และสินค้าวัฒนธรรม)', 'Current mode: Under 20 (non-alcoholic & cultural categories only)')}
              </span>
              <div className="footer-legal-links">
                <RouterLink to="/">{t('ดูเปรียบเทียบ 3 ธีม', 'Compare all 3 themes')}</RouterLink>
                <Link to="/">{t('เปลี่ยนช่วงอายุ', 'Change age mode')}</Link>
                <Link to="/privacy/">{t('นโยบายความเป็นส่วนตัวและคุกกี้ [I3]', 'Privacy & cookie policy [I3]')}</Link>
                <button type="button" className="footer-link-btn" onClick={openSettings}>
                  {t('ตั้งค่าคุกกี้', 'Cookie settings')}
                </button>
              </div>
            </div>
            <p className="footer-disclaimer">
              {t(
                'บริษัทและข้อมูลติดต่อเป็นข้อความชั่วคราว ยังไม่ใช่ข้อมูลสำหรับเผยแพร่ · เว็บไซต์เฟสนี้ไม่แสดงราคาสินค้าและไม่จำหน่ายออนไลน์ [K1]',
                'Company details are temporary sample placeholders. This phase displays no prices and does not sell alcohol online [K1].',
              )}
            </p>
          </div>

          <details className="ux-advice" id="ux-advice">
            <summary>{t('คำแนะนำ UX สำหรับแบบเดโมนี้ ไม่ใช่ข้อความเว็บไซต์จริง', 'UX & handover note for this prototype (not live website copy)')}</summary>
            <p>
              {t(
                'โครงสร้างทุกหน้าและป้ายรหัส [A1–K2] จัดทำขึ้นเพื่อให้ทางบริษัทตรวจสอบตำแหน่งข้อมูลที่ต้องส่งมอบตามเอกสารขอข้อมูล มีให้เปรียบเทียบ 3 ธีม (/1, /2, /3) โดยใช้เนื้อหาและ flow เดียวกันทั้งหมด',
                'Every page and [A1–K2] marker maps directly to the client request sheet. Three distinct brand themes (/1, /2, /3) share 100% of the same structure and flows.',
              )}
            </p>
          </details>
        </div>
      </div>
    </footer>
  )
}

function MobileDock() {
  const { t } = useLang()

  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement &&
      (el.tagName === 'TEXTAREA' ||
        el.tagName === 'SELECT' ||
        (el.tagName === 'INPUT' && !['checkbox', 'radio', 'button', 'submit'].includes((el as HTMLInputElement).type)))
    const onIn = (e: FocusEvent) => {
      if (isField(e.target)) document.documentElement.classList.add('typing')
    }
    const onOut = () => document.documentElement.classList.remove('typing')
    document.addEventListener('focusin', onIn)
    document.addEventListener('focusout', onOut)
    return () => {
      document.removeEventListener('focusin', onIn)
      document.removeEventListener('focusout', onOut)
      onOut()
    }
  }, [])

  const items = [
    { to: '/home/', end: true, icon: <House size={20} aria-hidden="true" />, label: t('หน้าแรก', 'Home') },
    { to: '/products/', end: false, icon: <GlassWater size={20} aria-hidden="true" />, label: t('สินค้า', 'Products') },
    { to: '/pairing/', end: false, icon: <Sparkles size={20} aria-hidden="true" />, label: t('จับคู่', 'Pairing') },
    { to: '/branches/', end: false, icon: <MapPin size={20} aria-hidden="true" />, label: t('สาขา', 'Branches') },
    { to: '/contact/', end: false, icon: <MessageCircle size={20} aria-hidden="true" />, label: t('ติดต่อ', 'Contact') },
  ]

  return (
    <nav className="mobile-dock" aria-label={t('แถบนำทางด่วนบนมือถือ', 'Mobile quick navigation')}>
      {items.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.end} className="mobile-dock__item">
          <span className="mobile-dock__icon">{item.icon}</span>
          <span className="mobile-dock__label">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}

export function Layout() {
  const { audience } = useAudience()
  const { lang } = useLang()
  const { pathname, search, hash } = useLocation()
  const activeTheme = themeOf(pathname) ?? '1'
  useSyncThemeAttribute(activeTheme)
  useDocumentLang()
  useNavigationEffects()

  if (audience === null) {
    saveAgeDestination(pathname + search + hash)
    return <Navigate to={lang === 'en' ? `/${activeTheme}/en/` : `/${activeTheme}/`} replace />
  }

  return (
    <>
      <DemoTopBar />
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <MobileDock />
      <CookieBanner />
      <CookieSettings />
    </>
  )
}
