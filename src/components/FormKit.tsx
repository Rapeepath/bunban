import { useState, type FormEvent, type ReactNode } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { SITE } from '../data/site'
import { Link, useLang, type LangValue } from '../lib/i18n'
import { reference, submit, type FormKind, type Submission } from '../lib/inbox'

/** Field specs come from each page already in the page's language (labels, options, hints) */
export interface FieldSpec {
  name: string
  label: string
  required?: boolean
  type?: 'text' | 'tel' | 'email' | 'date' | 'number' | 'textarea' | 'select'
  options?: string[]
  hint?: string
  autoComplete?: string
  inputMode?: 'numeric' | 'tel' | 'email' | 'text'
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE = /^[0-9+\-\s()]{9,}$/

/** "Event date" → "event date" for use mid-sentence; acronyms such as "LINE ID" keep their capitals */
function midSentence(label: string): string {
  return /^[A-Z][a-z]/.test(label) ? label[0].toLowerCase() + label.slice(1) : label
}

function validate(spec: FieldSpec, value: string, t: LangValue['t']): string {
  const v = value.trim()
  if (spec.required && !v) return t(`กรอก${spec.label}`, `${spec.type === 'select' ? 'Please choose' : 'Please enter'} ${midSentence(spec.label)}`)
  if (v && spec.type === 'email' && !EMAIL.test(v)) return t('อีเมลไม่ถูกต้อง ตัวอย่าง name@example.com', 'Please check the email address, for example name@example.com')
  if (v && spec.type === 'tel' && !PHONE.test(v)) return t('เบอร์โทรต้องมีอย่างน้อย 9 หลัก', 'A phone number needs at least 9 digits')
  return ''
}

export function Field({ spec, value, error, onChange, idPrefix }: { spec: FieldSpec; value: string; error?: string; onChange: (v: string) => void; idPrefix: string }) {
  const { t } = useLang()
  const id = `${idPrefix}-${spec.name}`
  const describedBy = [spec.hint ? `${id}-hint` : '', error ? `${id}-err` : ''].filter(Boolean).join(' ') || undefined
  const common = {
    id,
    name: spec.name,
    value,
    required: spec.required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
  }
  return (
    <div className="field">
      <label htmlFor={id}>
        {spec.label}
        {spec.required && (
          <span className="req" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {spec.type === 'textarea' ? (
        <textarea {...common} />
      ) : spec.type === 'select' ? (
        <select {...common}>
          <option value="">{t('เลือก', 'Choose…')}</option>
          {spec.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input {...common} type={spec.type ?? 'text'} autoComplete={spec.autoComplete} inputMode={spec.inputMode} />
      )}
      {spec.hint && (
        <p id={`${id}-hint`} className="field__hint">
          {spec.hint}
        </p>
      )}
      {error && (
        <p id={`${id}-err`} className="field__error">
          {error}
        </p>
      )}
    </div>
  )
}

/**
 * A complete mock form: fields in rows, a separate unticked box for marketing news, the privacy notice
 * acknowledgement beside the send button, and a honeypot. Sending stores the entry in this browser only,
 * with the language it was filled in.
 */
export function MockForm({
  kind,
  idPrefix,
  rows,
  purpose,
  sendLabel,
  doneTitle,
  doneText,
  extra,
}: {
  kind: FormKind
  idPrefix: string
  rows: FieldSpec[][]
  /**
   * what the data is used for, quoted in the privacy line: in Thai it follows "จะใช้ข้อมูลนี้" (e.g.
   * "เพื่อตอบคำถามของคุณ"), in English it follows "will use this information" (e.g. "to answer your question")
   */
  purpose: string
  sendLabel: string
  doneTitle: string
  doneText: string
  extra?: (values: Record<string, string>, set: (name: string, v: string) => void) => ReactNode
}) {
  const { lang, t } = useLang()
  const specs = rows.flat()
  const [values, setValues] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [ack, setAck] = useState(false)
  const [ackError, setAckError] = useState(false)
  const [optIn, setOptIn] = useState(false)
  const [trap, setTrap] = useState('')
  const [sent, setSent] = useState<Submission | null>(null)

  const set = (name: string, v: string) => {
    setValues((s) => ({ ...s, [name]: v }))
    if (errors[name]) setErrors((s) => ({ ...s, [name]: '' }))
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const next: Record<string, string> = {}
    for (const s of specs) {
      const err = validate(s, values[s.name] ?? '', t)
      if (err) next[s.name] = err
    }
    setErrors(next)
    setAckError(!ack)
    const firstBad = specs.find((s) => next[s.name])
    if (firstBad) {
      document.getElementById(`${idPrefix}-${firstBad.name}`)?.focus()
      return
    }
    if (!ack) {
      document.getElementById(`${idPrefix}-ack`)?.focus()
      return
    }
    if (trap) return // bots fill every field
    setSent(submit(kind, values, optIn, lang))
  }

  if (sent) {
    return (
      <div className="form__done" role="status">
        <CheckCircle2 aria-hidden="true" color="var(--leaf)" size={40} />
        <h3>{doneTitle}</h3>
        <p>
          {/* English sentences follow, so make sure the page's line ends with a full stop */}
          {lang === 'en' && !/[.!?]$/.test(doneText.trim()) ? `${doneText.trim()}.` : doneText}{' '}
          {t<ReactNode>(
            <>
              เลขอ้างอิง <strong>{reference(sent)}</strong> ใช้ถามต่อทาง LINE {SITE.lineId} ได้
            </>,
            <>
              Your reference number is <strong>{reference(sent)}</strong>. Quote it on LINE {SITE.lineId} if you have any follow-up questions.
            </>,
          )}
        </p>
        <p className="form__legal">
          {t(
            'เว็บต้นแบบ: ข้อมูลนี้เก็บไว้ในเบราว์เซอร์ของคุณเท่านั้น ยังไม่ได้ส่งถึงทีมงานจริง',
            'Prototype site: this information is kept in your browser only and has not been sent to a real team.',
          )}
        </p>
        <button type="button" className="btn btn--ghost btn--small" onClick={() => { setSent(null); setValues({}); setAck(false); setOptIn(false) }}>
          {t('ส่งอีกเรื่อง', 'Send another')}
        </button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {rows.map((row, i) => (
        <div key={i} className={row.length > 1 ? 'form__row' : undefined}>
          {row.map((s) => (
            <Field key={s.name} spec={s} value={values[s.name] ?? ''} error={errors[s.name]} onChange={(v) => set(s.name, v)} idPrefix={idPrefix} />
          ))}
        </div>
      ))}
      {extra?.(values, set)}

      <div className="honeypot" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>{t('เว้นช่องนี้ว่างไว้', 'Leave this field empty')}</label>
        <input id={`${idPrefix}-website`} name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>

      <label className="check">
        <input
          id={`${idPrefix}-ack`}
          type="checkbox"
          checked={ack}
          aria-invalid={ackError ? true : undefined}
          aria-describedby={ackError ? `${idPrefix}-ack-err` : undefined}
          onChange={(e) => {
            setAck(e.target.checked)
            if (e.target.checked) setAckError(false)
          }}
        />
        <span>
          {t<ReactNode>(
            <>
              ฉันได้อ่าน<Link to="/privacy">ประกาศความเป็นส่วนตัว</Link>แล้ว และรับทราบว่า{SITE.brand}จะใช้ข้อมูลนี้{purpose}
            </>,
            <>
              I have read the <Link to="/privacy">privacy notice</Link> and understand that {SITE.brandEn} will use this information{' '}
              {purpose.replace(/\.$/, '')}.
            </>,
          )}
          <span className="req" aria-hidden="true">
            {' '}
            *
          </span>
        </span>
      </label>
      {ackError && (
        <p id={`${idPrefix}-ack-err`} className="field__error">
          {t('ติ๊กรับทราบประกาศความเป็นส่วนตัวก่อนส่ง', 'Please tick the box to confirm you have read the privacy notice before sending.')}
        </p>
      )}
      <label className="check">
        <input type="checkbox" checked={optIn} onChange={(e) => setOptIn(e.target.checked)} />
        <span>
          {t(
            `ยินดีรับข่าวสารจาก${SITE.brand}ทางอีเมลหรือ LINE (ไม่บังคับ) ยกเลิกได้ทุกเมื่อ`,
            `Send me news from ${SITE.brandEn} by email or LINE (optional). I can unsubscribe at any time.`,
          )}
        </span>
      </label>
      <div>
        <button type="submit" className="btn btn--primary">
          {sendLabel}
        </button>
      </div>
    </form>
  )
}
