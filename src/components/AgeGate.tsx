import { useState, type FormEvent } from 'react'
import { LEGAL_AGE, ageOn, useAudience } from '../lib/audience'
import { useLang } from '../lib/i18n'
import { KhitBand } from './Khit'
import { Modal } from './Modal'

const MONTHS = {
  th: ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
}

/**
 * First thing on every first visit: the birth year (Buddhist era on Thai pages, as Thai forms ask it;
 * Common Era on English pages). Day and month are asked only when the year alone can't tell, i.e. for
 * someone turning 20 this year. Only the outcome is remembered: adult (everything) or minor (Thung Hom
 * drinks and merch only).
 */
export function AgeGate() {
  const { audience, setAudience } = useAudience()
  const { lang, t, pick } = useLang()
  const today = new Date()
  /** the year as the visitor reads it: พ.ศ. in Thai, CE in English */
  const offset = lang === 'th' ? 543 : 0
  const thisYear = today.getFullYear() + offset
  const [year, setYear] = useState('')
  const [month, setMonth] = useState('')
  const [day, setDay] = useState('')
  const [error, setError] = useState('')

  const shownYear = Number(year)
  const needsDay = year !== '' && shownYear === thisYear - LEGAL_AGE

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!year) {
      setError(t('เลือกปีเกิดก่อน', 'Please choose your year of birth first.'))
      return
    }
    if (needsDay && (!month || !day)) {
      setError(
        t(
          'ปีเกิดนี้อายุครบ 20 ในปีนี้ ขอวันและเดือนเกิดด้วย',
          'People born in this year turn 20 this year, so we also need the day and month of your birth.',
        ),
      )
      return
    }
    const age = ageOn({ year: shownYear - offset, month: needsDay ? Number(month) : 1, day: needsDay ? Number(day) : 1 }, today)
    setAudience(age >= LEGAL_AGE ? 'adult' : 'minor')
  }

  const years = Array.from({ length: 90 }, (_, i) => thisYear - 5 - i)

  return (
    <Modal open={audience === null} labelledBy="age-title" describedBy="age-desc" className="age-gate">
      <KhitBand motifs={['heart', 'diamond', 'flower', 'diamond']} cell={5} ground="var(--indigo)" />
      <form className="age-gate__body" onSubmit={submit} noValidate>
        <h2 id="age-title">{t('สบายดีบ่', 'Sabai dee bor?')}</h2>
        <p id="age-desc" className="age-gate__desc">
          {t(
            'เว็บนี้มีข้อมูลเรื่องสาโท ซึ่งเป็นเครื่องดื่มแอลกอฮอล์สำหรับผู้มีอายุ 20 ปีบริบูรณ์ขึ้นไป ถ้ายังไม่ถึง เราจะพาไปดูเครื่องดื่มทุ่งหอมที่ไม่มีแอลกอฮอล์และของที่ระลึกแทน',
            'That’s “how are you?” in Isan. This site has information about sato, an alcoholic drink for people aged 20 and over. If you are under 20, we’ll show you our alcohol-free Thung Hom drinks and merchandise instead.',
          )}
        </p>

        <div className="field">
          <label htmlFor="age-year">{t('ปีเกิด (พ.ศ.)', 'Year of birth')}</label>
          <select
            id="age-year"
            value={year}
            onChange={(e) => {
              setYear(e.target.value)
              setError('')
            }}
            aria-invalid={error && !year ? true : undefined}
            aria-describedby={error ? 'age-error' : undefined}
          >
            <option value="">{t('เลือกปี', 'Choose a year')}</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        {needsDay && (
          <div className="form__row age-gate__day">
            <div className="field">
              <label htmlFor="age-day">{t('วันที่', 'Day')}</label>
              <select id="age-day" value={day} onChange={(e) => setDay(e.target.value)}>
                <option value="">{t('วัน', 'Day')}</option>
                {Array.from({ length: 31 }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="age-month">{t('เดือน', 'Month')}</label>
              <select id="age-month" value={month} onChange={(e) => setMonth(e.target.value)}>
                <option value="">{t('เดือน', 'Month')}</option>
                {pick(MONTHS).map((m, i) => (
                  <option key={m} value={i + 1}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {error && (
          <p id="age-error" className="field__error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn btn--primary age-gate__go">
          {t('เข้าเว็บ', 'Enter the site')}
        </button>
        <p className="age-gate__fine">
          {t(
            'เราไม่เก็บวันเกิด จำไว้เพียงว่าคุณอยู่กลุ่มไหนเป็นเวลา 30 วันในเครื่องนี้',
            'We do not keep your date of birth. This device only remembers which group you are in, for 30 days.',
          )}
        </p>
      </form>
    </Modal>
  )
}
