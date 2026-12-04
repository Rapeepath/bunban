import { useEffect, useState } from 'react'
import { useAudience } from '../lib/audience'
import { ALL, CATEGORIES, NONE, useConsent, type Choices } from '../lib/consent'
import { fullDate } from '../lib/format'
import { Link, useLang } from '../lib/i18n'
import { Modal } from './Modal'

/** Bottom banner on the first visit, after the age check. Accept and reject carry equal weight. */
export function CookieBanner() {
  const { audience } = useAudience()
  const { choices, decide, openSettings, settingsOpen } = useConsent()
  const { t } = useLang()
  if (choices || audience === null || settingsOpen) return null
  return (
    <section className="cookie-banner" aria-labelledby="cookie-title">
      <div className="cookie-banner__inner wrap">
        <div className="cookie-banner__text">
          <h2 id="cookie-title">{t('คุกกี้บนเว็บนี้', 'Cookies on this site')}</h2>
          <p>
            {t(
              'เราใช้คุกกี้ที่จำเป็นเพื่อจำคำตอบเรื่องอายุ ส่วนคุกกี้วิเคราะห์ การตลาด และแผนที่ จะทำงานเมื่อคุณอนุญาตเท่านั้น',
              'We use necessary cookies to remember your age answer. Analytics, marketing and map cookies only run if you allow them.',
            )}{' '}
            <Link to="/privacy#cookies">{t('อ่านนโยบายคุกกี้', 'Read the cookie policy')}</Link>
          </p>
        </div>
        <div className="cookie-banner__actions">
          <button type="button" className="btn btn--primary btn--small" onClick={() => decide(NONE, 'reject-all')}>
            {t('ปฏิเสธที่ไม่จำเป็น', 'Reject non-essential')}
          </button>
          <button type="button" className="btn btn--primary btn--small" onClick={() => decide(ALL, 'accept-all')}>
            {t('ยอมรับทั้งหมด', 'Accept all')}
          </button>
          <button type="button" className="btn btn--ghost btn--small" onClick={openSettings}>
            {t('ตั้งค่า', 'Settings')}
          </button>
        </div>
      </div>
    </section>
  )
}

/** Per-category settings; reopened any time from the footer */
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
            'เลือกได้ทีละประเภท เปลี่ยนใจได้ทุกเมื่อจากลิงก์ “ตั้งค่าคุกกี้” ท้ายเว็บ',
            'Choose each type separately. You can change your mind at any time from the “Cookie settings” link at the foot of every page.',
          )}
          {decidedAt ? t(` ตั้งค่าล่าสุดเมื่อ ${fullDate(decidedAt, lang)}`, ` Last changed on ${fullDate(decidedAt, lang)}.`) : ''}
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
          <button type="button" className="btn btn--primary" onClick={() => decide(draft, 'custom')}>
            {t('บันทึกการตั้งค่า', 'Save settings')}
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => decide(NONE, 'reject-all')}>
            {t('ปฏิเสธที่ไม่จำเป็น', 'Reject non-essential')}
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => decide(ALL, 'accept-all')}>
            {t('ยอมรับทั้งหมด', 'Accept all')}
          </button>
        </div>
      </div>
    </Modal>
  )
}
