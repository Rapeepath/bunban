import { useEffect } from 'react'
import { Link as RouterLink } from 'react-router'
import { KhitBand } from '../components/Khit'
import { LangSwitch } from '../components/Layout'
import { useLang } from '../lib/i18n'
import { THEME_LIST, useSyncThemeAttribute, type ThemeId } from '../lib/theme'
import { useTitle } from '../lib/useTitle'

function MiniWireframe({ id }: { id: ThemeId }) {
  if (id === '1') {
    return (
      <div className="portal-wire" aria-hidden="true">
        <div className="portal-wire__bar" style={{ width: '55%' }} />
        <div className="portal-wire__row">
          <div className="portal-wire__box" style={{ borderRadius: '12px' }} />
          <div className="portal-wire__box" style={{ borderRadius: '12px', background: '#ee4d87', opacity: 0.45 }} />
        </div>
      </div>
    )
  }
  if (id === '2') {
    return (
      <div className="portal-wire" aria-hidden="true">
        <div className="portal-wire__bar" style={{ width: '40%', marginInline: 'auto' }} />
        <div className="portal-wire__bar" style={{ width: '85%', height: '2px', marginInline: 'auto' }} />
        <div className="portal-wire__row">
          <div className="portal-wire__box" />
          <div className="portal-wire__box" />
        </div>
      </div>
    )
  }
  return (
    <div className="portal-wire portal-wire__bento" aria-hidden="true">
      <div className="portal-wire__wide" />
      <div className="portal-wire__row">
        <div className="portal-wire__box" />
        <div className="portal-wire__box" />
      </div>
    </div>
  )
}

export default function ThemeChooserPage() {
  const { lang, t } = useLang()
  useSyncThemeAttribute('portal')
  useTitle(t('เลือกแบบธีมเว็บไซต์ (3 แนวทาง)', 'Choose Website Theme (3 Directions)'))

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const prefix = (id: string, sub = '') => (lang === 'en' ? `/${id}/en/${sub}` : `/${id}/${sub}`)

  return (
    <div className="portal-page">
      <a className="skip-link" href="#main">
        {t('ข้ามไปยังเนื้อหาหลัก', 'Skip to main content')}
      </a>
      <header className="portal-hero">
        <div className="container">
          <div className="portal-hero__top">
            <span className="portal-card__route">{t('บุญบ้านหวานใจ · เปรียบเทียบ 3 แนวทาง UI', 'Boon Baan Waanjai · 3 Distinct UI Directions')}</span>
            <LangSwitch />
          </div>
          <h1>{t('เลือกชมเว็บไซต์ตัวอย่าง 3 แนวทาง', 'Explore 3 Distinct Brand UIs')}</h1>
          <p>
            {t(
              'ทั้ง 3 แบบใช้โครงสร้างหน้า ข้อมูลที่ขอจากบริษัท (A1–K2) สองภาษา ไทย/EN นโยบายคุกกี้ และฟังก์ชันจับคู่เครื่องดื่มครบเหมือนกันทุกประการ — แตกต่างกันทั้งการจัดวาง UI โครงสร้าง Header/Hero/การ์ด ฟอนต์ และอารมณ์แบรนด์ สามารถกดสลับเทียบ /1 /2 /3 ได้ทันทีจากแถบด้านบนของทุกหน้า',
              'All three directions share 100% of the same pages, client handover slots (A1–K2), bilingual TH/EN routes, cookie settings, and drink pairing tool — differing across header architecture, hero layout, card systems, typography, and mood.',
            )}
          </p>
        </div>
      </header>
      <KhitBand motifs={['diamond', 'flower', 'heart', 'flower']} cell={4} className="site-header__khit" />

      <main id="main" tabIndex={-1}>
        <div className="container portal-grid">
          {THEME_LIST.map((theme) => (
            <article key={theme.id} className="portal-card">
              <div className={`portal-card__preview portal-card__preview--${theme.id}`}>
                <span className="portal-card__route">/{theme.id}</span>
                <p className="portal-card__sample-title">{t('บุญบ้านหวานใจ', 'Boon Baan Waanjai')}</p>
                <MiniWireframe id={theme.id} />
                <div className="portal-swatches" aria-label={t('ชุดสีหลักของธีม', 'Theme color swatches')}>
                  {theme.swatches.map((hex) => (
                    <span key={hex} className="portal-swatch" style={{ background: hex }} title={hex} />
                  ))}
                </div>
              </div>
              <div className="portal-card__body">
                <h2>{t(theme.nameTh, theme.nameEn)}</h2>
                <p className="portal-card__tagline">{t(theme.taglineTh, theme.taglineEn)}</p>
                <p className="portal-card__mood">{t(theme.moodTh, theme.moodEn)}</p>
                <ul className="portal-card__ui-list">
                  {(lang === 'en' ? theme.uiTraitsEn : theme.uiTraitsTh).map((trait) => (
                    <li key={trait}>{trait}</li>
                  ))}
                </ul>
                <p className="portal-card__fonts">
                  {t('ฟอนต์:', 'Typography:')} {t(theme.fontsTh, theme.fontsEn)}
                </p>
                <div className="portal-card__actions">
                  <RouterLink className="button" to={prefix(theme.id)}>
                    {t(`เปิดธีม /${theme.id}`, `Open theme /${theme.id}`)}
                  </RouterLink>
                  <RouterLink className="text-link" to={prefix(theme.id, 'home/')}>
                    {t('ดูหน้าแรก', 'Open Home')}
                  </RouterLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  )
}
