import { useRef, useState, type FormEvent } from 'react'
import { Link, useLang } from '../lib/i18n'
import { useTitle } from '../lib/useTitle'

interface FormFields {
  name: string
  email: string
  phone: string
  organization: string
  message: string
  simulateFailure: boolean
}

interface SavedInquiry {
  at: string
  name: string
  email: string
  phone: string
  organization: string
  message: string
}

type FieldErrors = Partial<Record<'name' | 'email' | 'phone' | 'organization' | 'message', string>>
type MessageKind = '' | 'pending' | 'error' | 'success'

const INITIAL_FIELDS: FormFields = {
  name: '',
  email: '',
  phone: '',
  organization: '',
  message: '',
  simulateFailure: false,
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_CHARS_RE = /^[0-9+\s()-]+$/
const STORAGE_KEY = 'waanjai.contact-demo'

function loadSubmissions(): SavedInquiry[] {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(raw) ? raw : []
  } catch {
    return []
  }
}

function validate(fields: FormFields, isEn: boolean): FieldErrors {
  const errors: FieldErrors = {}
  const name = fields.name.trim()
  const email = fields.email.trim()
  const phone = fields.phone.trim()
  const organization = fields.organization.trim()
  const message = fields.message.trim()

  if (!name) errors.name = isEn ? 'Please enter your name' : 'กรุณากรอกชื่อ'
  else if (name.length < 2) errors.name = isEn ? 'Name must be at least 2 characters' : 'ชื่อควรมีอย่างน้อย 2 ตัวอักษร'
  else if (name.length > 80) errors.name = isEn ? 'Name exceeds 80 characters' : 'ชื่อยาวเกิน 80 ตัวอักษร'

  if (!email) errors.email = isEn ? 'Please enter your email' : 'กรุณากรอกอีเมล'
  else if (email.length > 254 || !EMAIL_RE.test(email)) {
    errors.email = isEn ? 'Please enter an email in the format name@example.com' : 'กรุณากรอกอีเมลในรูปแบบ name@example.com'
  }

  if (phone) {
    const digits = phone.replace(/\D/g, '')
    if (!PHONE_CHARS_RE.test(phone) || digits.length < 9 || digits.length > 10) {
      errors.phone = isEn
        ? 'Phone must have 9–10 digits and only use numbers or + ( ) -'
        : 'เบอร์โทรควรมีตัวเลข 9–10 หลัก และใช้ได้เฉพาะตัวเลขหรือเครื่องหมาย + ( ) -'
    }
  }

  if (organization.length > 120) {
    errors.organization = isEn ? 'Store or company name exceeds 120 characters' : 'ชื่อร้านหรือบริษัทยาวเกิน 120 ตัวอักษร'
  }

  if (!message) errors.message = isEn ? 'Please enter a message' : 'กรุณากรอกข้อความ'
  else if (message.length < 10) errors.message = isEn ? 'Message must be at least 10 characters' : 'ข้อความควรมีอย่างน้อย 10 ตัวอักษร'
  else if (message.length > 1000) errors.message = isEn ? 'Message exceeds 1,000 characters' : 'ข้อความยาวเกิน 1,000 ตัวอักษร'

  return errors
}

function saveDemoSubmission(fields: FormFields): SavedInquiry[] {
  const next: SavedInquiry[] = [
    {
      at: new Date().toISOString(),
      name: fields.name.trim(),
      email: fields.email.trim(),
      phone: fields.phone.trim(),
      organization: fields.organization.trim(),
      message: fields.message.trim(),
    },
    ...loadSubmissions(),
  ].slice(0, 50)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    /* ignore */
  }
  return next
}

export default function ContactPage() {
  const { lang, t } = useLang()
  const isEn = lang === 'en'
  useTitle(t('ติดต่อเรา', 'Contact Us'))

  const [fields, setFields] = useState<FormFields>(INITIAL_FIELDS)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [statusText, setStatusText] = useState('')
  const [statusKind, setStatusKind] = useState<MessageKind>('')
  const [pending, setPending] = useState(false)
  const [savedList, setSavedList] = useState<SavedInquiry[]>(loadSubmissions)

  const formRef = useRef<HTMLFormElement>(null)
  const msgRef = useRef<HTMLParagraphElement>(null)

  function focusStatus() {
    requestAnimationFrame(() => {
      const el = msgRef.current
      if (el) {
        el.scrollIntoView?.({ block: 'center', behavior: 'smooth' })
        el.focus()
      }
    })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return

    const nextErrors = validate(fields, isEn)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatusKind('error')
      setStatusText(t('กรุณาตรวจสอบข้อมูลในช่องที่ระบุ', 'Please check the highlighted fields'))
      const firstKey = (['name', 'email', 'phone', 'organization', 'message'] as const).find((k) => nextErrors[k])
      if (firstKey) {
        requestAnimationFrame(() => {
          formRef.current?.querySelector<HTMLElement>(`#id_${firstKey}`)?.focus()
        })
      }
      return
    }

    setErrors({})
    setPending(true)
    setStatusKind('pending')
    setStatusText(t('กำลังบันทึกข้อมูลตัวอย่าง', 'Saving sample submission'))

    setTimeout(() => {
      setPending(false)
      if (fields.simulateFailure) {
        setStatusKind('error')
        setStatusText(
          t(
            'ระบบตัวอย่างขัดข้อง ข้อมูลไม่ได้ถูกบันทึก กรุณาลองใหม่ภายหลัง',
            'Demo system error simulated. Data was not saved. Please try again later.',
          ),
        )
        focusStatus()
        return
      }

      const updated = saveDemoSubmission(fields)
      setSavedList(updated)
      setFields(INITIAL_FIELDS)
      setStatusKind('success')
      setStatusText(
        t(
          'บันทึกข้อมูลตัวอย่างในเครื่องเรียบร้อยแล้ว ไม่มีการส่งอีเมล',
          'Sample submission saved locally in this browser. No email was sent.',
        ),
      )
      focusStatus()
    }, 180)
  }

  function handleReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFields(INITIAL_FIELDS)
    setErrors({})
    setStatusText('')
    setStatusKind('')
    setPending(false)
  }

  return (
    <section className="view">
      <div className="container">
        <header className="page-intro">
          <h1 className="view-heading" id="contact-title" tabIndex={-1}>
            {t('ติดต่อเรา', 'Contact us')}
          </h1>
          <p className="lead">
            {t(
              'แบบฟอร์มนี้ทำงานในเครื่องเพื่อสาธิตเท่านั้น ครบทุกช่องตามที่เสนอในเอกสารขอข้อมูล (I1–I3 / A2–A3)',
              'Local demo form covering all proposed contact fields, PDPA retention slots, and company details (I1–I3 / A2–A3).',
            )}
          </p>
        </header>

        <div className="contact-layout">
          <section className="form-panel">
            <div className="form-intro">
              <h2>
                {t('ฝากข้อความ', 'Send a message')} <span className="req-tag">I1</span>
              </h2>
              <p>{t('กรอกข้อมูลตัวอย่างเพื่อทดสอบแบบฟอร์ม (5 ช่องมาตรฐาน: ชื่อ / อีเมล / เบอร์โทร / ชื่อร้านหรือบริษัท / ข้อความ)', 'Fill in sample data to test validation and local storage (5 standard fields: name, email, phone, organization, message).')}</p>
            </div>
            <p className="form-demo-warning">
              {t(
                'เดโม: ข้อมูลถูกบันทึกในฐานข้อมูลตัวอย่างบนเครื่องนี้ ไม่มีการส่งอีเมลหรือส่งออกนอกเครื่อง · ผู้รับผิดชอบข้อมูลและระยะเวลาจัดเก็บข้อมูล [I2] รอยืนยันจากบริษัท · อ่านโครง ',
                'Demo: saved locally in this browser only — no email sent. Data controller & retention period [I2] pending confirmation · See ',
              )}
              <Link to="/privacy/">{t('นโยบายความเป็นส่วนตัว [I3]', 'Privacy policy [I3]')}</Link>
            </p>

            <form ref={formRef} className="contact-form" method="post" noValidate onSubmit={handleSubmit} onReset={handleReset}>
              <div className="field">
                <label htmlFor="id_name">{t('ชื่อ (จำเป็น)', 'Name (required)')}</label>
                <input
                  type="text"
                  name="name"
                  id="id_name"
                  autoComplete="name"
                  minLength={2}
                  maxLength={80}
                  required
                  aria-describedby="name-error"
                  aria-invalid={errors.name ? 'true' : undefined}
                  value={fields.name}
                  disabled={pending}
                  onChange={(e) => setFields((f) => ({ ...f, name: e.target.value }))}
                />
                <p className="field-error" id="name-error">
                  {errors.name || ''}
                </p>
              </div>

              <div className="field">
                <label htmlFor="id_email">{t('อีเมล (จำเป็น)', 'Email (required)')}</label>
                <input
                  type="email"
                  name="email"
                  id="id_email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  aria-describedby="email-error"
                  aria-invalid={errors.email ? 'true' : undefined}
                  value={fields.email}
                  disabled={pending}
                  onChange={(e) => setFields((f) => ({ ...f, email: e.target.value }))}
                />
                <p className="field-error" id="email-error">
                  {errors.email || ''}
                </p>
              </div>

              <div className="field">
                <label htmlFor="id_phone">{t('เบอร์โทรศัพท์ (ไม่บังคับ)', 'Phone (optional)')}</label>
                <input
                  type="tel"
                  name="phone"
                  id="id_phone"
                  autoComplete="tel"
                  aria-describedby="phone-error"
                  aria-invalid={errors.phone ? 'true' : undefined}
                  value={fields.phone}
                  disabled={pending}
                  onChange={(e) => setFields((f) => ({ ...f, phone: e.target.value }))}
                />
                <p className="field-error" id="phone-error">
                  {errors.phone || ''}
                </p>
              </div>

              <div className="field">
                <label htmlFor="id_organization">{t('ชื่อร้านหรือบริษัท (ไม่บังคับ)', 'Store or company name (optional)')}</label>
                <input
                  type="text"
                  name="organization"
                  id="id_organization"
                  autoComplete="organization"
                  maxLength={120}
                  aria-describedby="organization-error"
                  aria-invalid={errors.organization ? 'true' : undefined}
                  value={fields.organization}
                  disabled={pending}
                  onChange={(e) => setFields((f) => ({ ...f, organization: e.target.value }))}
                />
                <p className="field-error" id="organization-error">
                  {errors.organization || ''}
                </p>
              </div>

              <div className="field field-full">
                <label htmlFor="id_message">{t('ข้อความ (จำเป็น)', 'Message (required)')}</label>
                <textarea
                  name="message"
                  id="id_message"
                  cols={40}
                  rows={10}
                  minLength={10}
                  maxLength={1000}
                  required
                  aria-describedby="message-error"
                  aria-invalid={errors.message ? 'true' : undefined}
                  value={fields.message}
                  disabled={pending}
                  onChange={(e) => setFields((f) => ({ ...f, message: e.target.value }))}
                />
                <p className="field-error" id="message-error">
                  {errors.message || ''}
                </p>
              </div>

              <div className="form-check">
                <input
                  id="simulate-failure"
                  name="simulate_failure"
                  type="checkbox"
                  checked={fields.simulateFailure}
                  disabled={pending}
                  onChange={(e) => setFields((f) => ({ ...f, simulateFailure: e.target.checked }))}
                />
                <label htmlFor="simulate-failure">
                  {t('จำลองกรณีระบบขัดข้องเมื่อกดส่ง (เฉพาะเดโม)', 'Simulate submission failure (demo only)')}
                </label>
              </div>

              <div className="form-actions">
                <button className="button" type="submit" disabled={pending} aria-busy={pending ? 'true' : undefined}>
                  {pending ? t('กำลังบันทึกข้อมูลตัวอย่าง', 'Saving sample submission') : t('บันทึกข้อมูลตัวอย่าง', 'Save sample submission')}
                </button>
                <button className="button button-secondary" type="reset" disabled={pending}>
                  {t('ล้างแบบฟอร์ม', 'Clear form')}
                </button>
              </div>

              <p ref={msgRef} className="form-message" role="status" aria-live="polite" data-kind={statusKind} tabIndex={-1}>
                {statusText}
              </p>
            </form>

            {/* Preview of locally stored demo inquiries so client sees how [I2] data is reviewed */}
            <details className="demo-inbox">
              <summary>
                {t(
                  `ดูรายการที่บันทึกล่าสุดในเครื่อง (${savedList.length}) · ตัวอย่างฝั่งผู้ดูแล [I2]`,
                  `View saved demo submissions (${savedList.length}) · Admin preview [I2]`,
                )}
              </summary>
              {savedList.length === 0 ? (
                <p className="map-note">{t('ยังไม่มีรายการที่บันทึก ลองกรอกแบบฟอร์มด้านบนแล้วกดส่ง', 'No submissions yet — submit the form above to preview.')}</p>
              ) : (
                <ul className="demo-inbox__list">
                  {savedList.slice(0, 5).map((item, idx) => (
                    <li key={item.at + idx} className="demo-inbox__item">
                      <strong>{item.name}</strong> ({item.email})
                      {item.organization ? ` · ${item.organization}` : ''}
                      <div>{item.message}</div>
                    </li>
                  ))}
                </ul>
              )}
            </details>
          </section>

          <aside className="company-info">
            <h2>
              {t('ข้อมูลบริษัท', 'Company details')} <span className="req-tag">A1–A3</span>
            </h2>
            <p>{t('ข้อมูลติดต่อจริงจะใส่หลังบริษัทตรวจสอบและยืนยัน (รองรับการแยกสำนักงานและโรงผลิตหากมีหลายที่)', 'Verified contact info will be placed here (supports separating office and production site if needed).')}</p>
            <dl>
              <div>
                <dt>{t('ชื่อบริษัท (ไทย / อังกฤษ) [A1]', 'Company name (TH / EN) [A1]')}</dt>
                <dd>{t('รอชื่อบริษัทตามกฎหมาย (ไทย + อังกฤษ)', 'Pending official legal name (TH + EN)')}</dd>
              </div>
              <div>
                <dt>{t('ที่อยู่ (สำนักงาน / โรงผลิต) [A2]', 'Address (Office / Production) [A2]')}</dt>
                <dd>{t('รอที่อยู่ที่ยืนยันแล้ว (แยกสำนักงาน/โรงผลิตได้)', 'Pending verified address(es)')}</dd>
              </div>
              <div>
                <dt>{t('เวลาทำการ [A2]', 'Business hours [A2]')}</dt>
                <dd>{t('รอวันและเวลาทำการจริง', 'Pending business hours')}</dd>
              </div>
              <div>
                <dt>{t('โทรศัพท์ [A2]', 'Phone [A2]')}</dt>
                <dd>{t('รอหมายเลขโทรศัพท์', 'Pending phone number')}</dd>
              </div>
              <div>
                <dt>{t('อีเมล [A2]', 'Email [A2]')}</dt>
                <dd>{t('รออีเมลติดต่อ', 'Pending contact email')}</dd>
              </div>
              <div>
                <dt>{t('ผู้รับผิดชอบข้อมูลผู้ติดต่อและระยะเวลาเก็บ [I2]', 'Data contact & retention [I2]')}</dt>
                <dd>{t('รอระบุผู้รับผิดชอบและจำนวนวัน/เดือนที่จัดเก็บ', 'Pending designated staff & retention period')}</dd>
              </div>
            </dl>

            <div className="company-social-box">
              <h3>
                {t('ช่องทางโซเชียล', 'Social channels')} <span className="req-tag">A3</span>
              </h3>
              <div className="social-slots">
                <span className="social-slot-btn">Facebook Page · {t('รอลิงก์', 'Pending')}</span>
                <span className="social-slot-btn">Instagram · {t('รอลิงก์', 'Pending')}</span>
                <span className="social-slot-btn">LINE OA · {t('รอลิงก์', 'Pending')}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
