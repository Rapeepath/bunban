import { useEffect, useState } from 'react'
import { useAudience } from '../lib/audience'
import { ALL, CATEGORIES, NONE, useConsent, type Choices } from '../lib/consent'
import { fullDate } from '../lib/format'
import { Link, useLang } from '../lib/i18n'
import { Modal } from './Modal'

/** Bottom banner on inner pages until the visitor chooses. Accept and reject carry equal weight. */
export function CookieBanner() {
  const { audience } = useAudience()
  const { choices, decide, openSettings, settingsOpen } = useConsent()
  const { t } = useLang()
  if (choices || audience === null || settingsOpen) return null
  return (
    <section className="cookie-banner" aria-labelledby="cookie-title">
      <div className="container cookie-banner__inner">
        <div className="cookie-banner__text">
          <h2 id="cookie-title">
            {t('คุกกี้และข้อมูลส่วนบุคคล', 'Cookies & privacy')} <span className="req-tag">I3</span>
          </h2>
          <p>
            {t(
              'พื้นที่แถบแจ้งเตือนคุกกี้ตาม PDPA (ข้อความนโยบายจริงรอฉบับที่บริษัทรับรอง) ใช้คุกกี้จำเป็นเพื่อจำช่วงอายุและการตั้งค่านี้',
              'PDPA cookie notice placeholder (final policy text awaiting company approval). Necessary cookies remember your age choice and these settings.',
            )}{' '}
            <Link to="/privacy/#cookies">{t('อ่านนโยบายคุกกี้', 'Read cookie policy')}</Link>
          </p>
        </div>
        <div className="cookie-banner__actions">
          <button type="button" className="button button-secondary button--sm" onClick={() => decide(NONE, 'reject-all')}>
            {t('ปฏิเสธที่ไม่จำเป็น', 'Reject non-essential')}
          </button>
          <button type="button" className="button button--sm" onClick={() => decide(ALL, 'accept-all')}>
            {t('ยอมรับทั้งหมด', 'Accept all')}
          </button>
          <button type="button" className="text-link" onClick={openSettings}>
            {t('ตั้งค่า', 'Settings')}
          </button>
        </div>
      </div>
    </section>
  )
}

/** Per-category cookie settings; reopened any time from the footer */
export function CookieSettings() {
  const { choices, decidedAt, decide, settingsOpen, closeSettings } = useConsent()
  const { lang, t, pick } = useLang()
  const [draft, setDraft] = useState<Choices>(choices ?? NONE)

  useEffect(() => {
    if (settingsOpen) setDraft(choices ?? NONE)
  }, [settingsOpen, choices])

  return (
    <Modal open={settingsOpen} labelledBy="cookie-settings-title" onCancel={closeSettings} className="cookie-settings">
      <div className="cookie-settings__body">
        <h2 id="cookie-settings-title">{t('ตั้งค่าคุกกี้', 'Cookie settings')}</h2>
        <p className="cookie-settings__lead">
          {t(
            'เลือกอนุญาตได้ทีละประเภท และเปลี่ยนใจได้ทุกเมื่อจากลิงก์ “ตั้งค่าคุกกี้” ท้ายเว็บ (ข้อความฉบับจริงรอการรับรองจากบริษัท [I3])',
            'Choose each category separately and update any time via “Cookie settings” in the footer (final wording awaiting company approval [I3]).',
          )}
          {decidedAt ? t(` · ตั้งค่าล่าสุดเมื่อ ${fullDate(decidedAt, lang)}`, ` · Last updated ${fullDate(decidedAt, lang)}.`) : ''}
        </p>
        <ul className="cookie-list">
          {CATEGORIES.map((c) => {
            const fixed = c.id === 'necessary'
            const on = fixed ? true : draft[c.id as keyof Choices]
            return (
              <li key={c.id} className="cookie-list__item">
                <div>
                  <h3 id={`ck-${c.id}`}>{pick(c.name)}</h3>
                  <p id={`ck-${c.id}-d`}>{pick(c.text)}</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    role="switch"
                    checked={on}
                    disabled={fixed}
                    aria-labelledby={`ck-${c.id}`}
                    aria-describedby={`ck-${c.id}-d`}
                    onChange={(e) => !fixed && setDraft({ ...draft, [c.id]: e.target.checked })}
                  />
                  <span className="switch__track" aria-hidden="true" />
                  <span className="switch__state" aria-hidden="true">
                    {fixed ? t('เปิดตลอด', 'Always on') : on ? t('เปิด', 'On') : t('ปิด', 'Off')}
                  </span>
                </label>
              </li>
            )
          })}
        </ul>
        <div className="cookie-settings__actions">
          <button type="button" className="button" onClick={() => decide(draft, 'custom')}>
            {t('บันทึกการตั้งค่า', 'Save settings')}
          </button>
          <button type="button" className="button button-secondary" onClick={() => decide(NONE, 'reject-all')}>
            {t('ปฏิเสธที่ไม่จำเป็น', 'Reject non-essential')}
          </button>
          <button type="button" className="button button-secondary" onClick={() => decide(ALL, 'accept-all')}>
            {t('ยอมรับทั้งหมด', 'Accept all')}
          </button>
          <button type="button" className="text-link" onClick={closeSettings}>
            {t('ปิดหน้าต่าง', 'Close')}
          </button>
        </div>
      </div>
    </Modal>
  )
}
