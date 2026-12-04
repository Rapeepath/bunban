import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router'
import { ARTICLES } from '../data/articles'
import { ARTICLES_EN } from '../data/en/articles'
import { PRODUCTS_EN } from '../data/en/products'
import { BUY_CHANNELS, REGIONS } from '../data/locations'
import { PARTNER_TYPE, PARTNERS } from '../data/partners'
import { kindLabel, PRODUCTS } from '../data/products'
import { SITE } from '../data/site'
import { countClicks, readClicks, writeClicks, type Click, type ClickKind } from '../lib/clicks'
import { clock, thaiDate } from '../lib/format'
import { readInbox, reference, writeInbox, type FormKind, type Submission } from '../lib/inbox'
import './AdminPage.css'

/*
 * Back office (Thai only, not linked from the site).
 * UC13: the web team sees who got in touch and how many clicks went to each partner.
 * UC14: the company's admin managing products itself is phase 2; the screen shows where it will go.
 * The dashed lines in the use-case diagram are phase 2, so in this phase the admin can look but not change.
 * Mock-up: the PINs live in the code and the data in this browser, so this is a demo, not access control.
 */
type Role = 'web' | 'admin'
const ROLES: Record<Role, { name: string; pin: string; note: string }> = {
  web: { name: 'ทีมเว็บ', pin: '1111', note: 'ดูและจัดการข้อมูลผู้ติดต่อ จำนวนคลิก และเนื้อหา' },
  admin: { name: `แอดมิน${SITE.brand}`, pin: '2222', note: 'ดูรายงานได้ จัดการสินค้าเองในเฟส 2' },
}
const SESSION_KEY = 'waanjai.admin'

const FORM_KIND: Record<FormKind, string> = { contact: 'ติดต่อ', catering: 'จัดเลี้ยง', partner: 'พาร์ทเนอร์' }

const FIELD_LABEL: Record<string, string> = {
  name: 'ชื่อ',
  company: 'บริษัทหรือร้าน',
  org: 'บริษัทหรือชื่องาน',
  legal: 'ชื่อนิติบุคคล',
  role: 'ตำแหน่ง',
  phone: 'เบอร์โทร',
  email: 'อีเมล',
  line: 'LINE ID',
  topic: 'หัวข้อ',
  message: 'ข้อความ',
  date: 'วันที่จัดงาน',
  guests: 'จำนวนแขก',
  type: 'รูปแบบงาน',
  place: 'จังหวัดและสถานที่',
  budget: 'งบประมาณ',
  want: 'สนใจ',
  area: 'พื้นที่ที่ดูแล',
  way: 'รูปแบบที่สนใจ',
  channel: 'ช่องทางขายหลัก',
  licence: 'ใบอนุญาตจำหน่ายสุรา',
  site: 'เว็บไซต์',
  more: 'รายละเอียดเพิ่มเติม',
}

function readRole(): Role | null {
  try {
    const r = sessionStorage.getItem(SESSION_KEY)
    return r === 'web' || r === 'admin' ? r : null
  } catch {
    return null
  }
}

/** One line that says what the person wants, for the table */
function summary(s: Submission): string {
  const f = s.fields
  if (s.kind === 'catering') return [f.type, f.date && `วันที่ ${f.date}`, f.guests && `${f.guests} คน`].filter(Boolean).join(' · ')
  if (s.kind === 'partner') return [f.way, f.area].filter(Boolean).join(' · ')
  return [f.topic, f.message].filter(Boolean).join(': ')
}

function when(iso: string) {
  return `${thaiDate(iso)} ${clock(iso)} น.`
}

/** Excel opens UTF-8 CSV as Thai only with a byte-order mark */
function downloadCsv(name: string, rows: (string | number)[][]) {
  const csv = '﻿' + rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  URL.revokeObjectURL(url)
}

// ---------------------------------------------------------------------------------------------- demo data

const SAMPLE_PEOPLE = [
  { name: 'สมชาย ใจดี', company: 'ร้านแซ่บอีหลี', phone: '081-000-0001', email: 'somchai@example.com' },
  { name: 'มาลี ศรีสุข', company: 'บริษัท ตัวอย่างอีเวนต์ จำกัด', phone: '082-000-0002', email: 'malee@example.com' },
  { name: 'Anna Berg', company: 'Hostel Example', phone: '083-000-0003', email: 'anna@example.com' },
  { name: 'ธนพล วงศ์ใหญ่', company: 'ห้างหุ้นส่วนจำกัด ตัวอย่างการค้า', phone: '084-000-0004', email: 'thanapon@example.com' },
  { name: 'ปวีณา คำดี', company: '', phone: '085-000-0005', email: 'paweena@example.com' },
]

function sampleSubmissions(now = Date.now()): Submission[] {
  const day = 86_400_000
  const rows: Omit<Submission, 'id'>[] = [
    { kind: 'contact', at: '', fields: { ...SAMPLE_PEOPLE[0], topic: 'สั่งซื้อสำหรับธุรกิจ', message: 'อยากได้ทุ่งหอมหมากเม่าโซดาไปขายที่ร้าน 5 ลังต่อเดือน' }, marketingOptIn: true, lang: 'th' },
    { kind: 'catering', at: '', fields: { ...SAMPLE_PEOPLE[1], org: SAMPLE_PEOPLE[1].company, date: '2026-12-20', guests: '180', type: 'งานเลี้ยงบริษัท', place: 'ขอนแก่น โรงแรมในเมือง', budget: '30,000–80,000 บาท', want: 'บาร์ทุ่งหอม' }, marketingOptIn: false, lang: 'th' },
    { kind: 'contact', at: '', fields: { ...SAMPLE_PEOPLE[2], topic: 'Visiting the brewhouse', message: 'Can a group of 12 visit on a Saturday in January?' }, marketingOptIn: false, lang: 'en' },
    { kind: 'partner', at: '', fields: { ...SAMPLE_PEOPLE[3], area: 'อุดรธานี หนองคาย', way: 'ตัวแทนจำหน่ายรายพื้นที่', channel: 'ร้านค้าส่ง', licence: 'มีแล้ว' }, marketingOptIn: true, lang: 'th', handled: true },
    { kind: 'contact', at: '', fields: { ...SAMPLE_PEOPLE[4], topic: 'สอบถามสินค้า', message: 'เสื้อลายขิดมีไซซ์ 3XL ไหมคะ' }, marketingOptIn: false, lang: 'th', handled: true },
    { kind: 'catering', at: '', fields: { ...SAMPLE_PEOPLE[4], date: '2027-01-15', guests: '60', type: 'งานบุญหรืองานบวช', place: 'มหาสารคาม ที่บ้าน', want: 'เวิร์กช็อปน้ำสมุนไพร' }, marketingOptIn: false, lang: 'th' },
  ]
  return rows.map((r, i) => {
    const at = new Date(now - (i * 2.3 + 0.2) * day).toISOString()
    return { ...r, at, id: `${r.kind}-sample${i}${Date.now().toString(36)}`, sample: true }
  })
}

function sampleClicks(now = Date.now()): Click[] {
  const day = 86_400_000
  const out: Click[] = []
  // weights so the table has a clear order, like real referrals would
  const partnerWeight = [9, 4, 7, 3, 2, 5]
  PARTNERS.forEach((p, i) => {
    const n = partnerWeight[i % partnerWeight.length] * 3
    for (let k = 0; k < n; k++) out.push({ kind: 'partner', id: p.id, at: new Date(now - Math.random() * 40 * day).toISOString(), from: '/partners', sample: true })
  })
  BUY_CHANNELS.forEach((c, i) => {
    const n = [22, 14, 6][i] ?? 5
    for (let k = 0; k < n; k++) out.push({ kind: 'buy', id: c.id, at: new Date(now - Math.random() * 40 * day).toISOString(), from: '/products/mak-mao-soda', sample: true })
  })
  return out.sort((a, b) => a.at.localeCompare(b.at))
}

// ---------------------------------------------------------------------------------------------- data hook

/** Inbox and clicks from this browser; refreshes when a visitor tab changes them */
function useBackOfficeData() {
  const [inbox, setInbox] = useState<Submission[]>(readInbox)
  const [clicks, setClicks] = useState<Click[]>(readClicks)
  const reload = useCallback(() => {
    setInbox(readInbox())
    setClicks(readClicks())
  }, [])
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === 'waanjai.inbox' || e.key === 'waanjai.clicks') reload()
    }
    window.addEventListener('storage', onStorage)
    window.addEventListener('focus', reload)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('focus', reload)
    }
  }, [reload])
  const saveInbox = (list: Submission[]) => {
    writeInbox(list)
    setInbox(readInbox())
  }
  const saveClicks = (list: Click[]) => {
    writeClicks(list)
    setClicks(readClicks())
  }
  return { inbox, clicks, saveInbox, saveClicks }
}

// ---------------------------------------------------------------------------------------------- screens

function Login({ onIn }: { onIn: (r: Role) => void }) {
  const [role, setRole] = useState<Role>('web')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')

  function go(e: FormEvent) {
    e.preventDefault()
    if (pin !== ROLES[role].pin) {
      setError('PIN ไม่ถูกต้อง')
      document.getElementById('admin-pin')?.focus()
      return
    }
    try {
      sessionStorage.setItem(SESSION_KEY, role)
    } catch {
      /* the session lasts for this page only */
    }
    onIn(role)
  }

  return (
    <main className="admin-login">
      <form className="admin-login__card" onSubmit={go} noValidate>
        <p className="admin-login__brand">{SITE.brand}</p>
        <h1>เข้าสู่หลังบ้าน</h1>
        <fieldset className="admin-roles">
          <legend>เข้าในฐานะ</legend>
          {(Object.keys(ROLES) as Role[]).map((r) => (
            <label key={r} className="admin-role">
              <input type="radio" name="role" value={r} checked={role === r} onChange={() => setRole(r)} />
              <span>
                <strong>{ROLES[r].name}</strong>
                <span>{ROLES[r].note}</span>
              </span>
            </label>
          ))}
        </fieldset>
        <div className="field">
          <label htmlFor="admin-pin">PIN</label>
          <input
            id="admin-pin"
            type="password"
            inputMode="numeric"
            autoComplete="off"
            value={pin}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'admin-pin-err' : 'admin-pin-hint'}
            onChange={(e) => {
              setPin(e.target.value)
              setError('')
            }}
          />
          {error ? (
            <p id="admin-pin-err" className="field__error" role="alert">
              {error}
            </p>
          ) : (
            <p id="admin-pin-hint" className="field__hint">
              เว็บต้นแบบ: ทีมเว็บ 1111 · แอดมิน 2222
            </p>
          )}
        </div>
        <button type="submit" className="btn btn--primary">
          เข้าสู่ระบบ
        </button>
        <Link to="/" className="admin-login__back">
          กลับหน้าเว็บ
        </Link>
      </form>
    </main>
  )
}

function Contacts({ inbox, canEdit, save }: { inbox: Submission[]; canEdit: boolean; save: (l: Submission[]) => void }) {
  const [kind, setKind] = useState<FormKind | 'all'>('all')
  const [status, setStatus] = useState<'all' | 'open' | 'done'>('all')
  const [q, setQ] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return [...inbox]
      .reverse()
      .filter((s) => kind === 'all' || s.kind === kind)
      .filter((s) => status === 'all' || (status === 'done' ? s.handled : !s.handled))
      .filter((s) => !needle || Object.values(s.fields).join(' ').toLowerCase().includes(needle))
  }, [inbox, kind, status, q])

  function toggle(id: string) {
    save(inbox.map((s) => (s.id === id ? { ...s, handled: !s.handled } : s)))
  }

  function exportCsv() {
    const keys = Object.keys(FIELD_LABEL)
    downloadCsv(`contacts-${new Date().toISOString().slice(0, 10)}.csv`, [
      ['เลขอ้างอิง', 'วันที่', 'ประเภท', 'ภาษา', 'สถานะ', 'รับข่าวสาร', ...keys.map((k) => FIELD_LABEL[k])],
      ...list.map((s) => [reference(s), when(s.at), FORM_KIND[s.kind], s.lang === 'en' ? 'EN' : 'TH', s.handled ? 'ตอบแล้ว' : 'ยังไม่ตอบ', s.marketingOptIn ? 'ยินยอม' : '-', ...keys.map((k) => s.fields[k] ?? '')]),
    ])
  }

  return (
    <section aria-labelledby="contacts-title">
      <div className="admin-head">
        <h2 id="contacts-title">ผู้ติดต่อ</h2>
        {canEdit && list.length > 0 && (
          <button type="button" className="btn btn--ghost btn--small" onClick={exportCsv}>
            ดาวน์โหลด CSV
          </button>
        )}
      </div>
      <div className="admin-filters">
        <div className="field">
          <label htmlFor="f-kind">ฟอร์ม</label>
          <select id="f-kind" value={kind} onChange={(e) => setKind(e.target.value as FormKind | 'all')}>
            <option value="all">ทุกฟอร์ม</option>
            {(Object.keys(FORM_KIND) as FormKind[]).map((k) => (
              <option key={k} value={k}>
                {FORM_KIND[k]}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-status">สถานะ</label>
          <select id="f-status" value={status} onChange={(e) => setStatus(e.target.value as 'all' | 'open' | 'done')}>
            <option value="all">ทั้งหมด</option>
            <option value="open">ยังไม่ตอบ</option>
            <option value="done">ตอบแล้ว</option>
          </select>
        </div>
        <div className="field admin-filters__search">
          <label htmlFor="f-q">ค้นหา</label>
          <input id="f-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ชื่อ เบอร์ อีเมล หรือข้อความ" />
        </div>
      </div>
      <p className="admin-count" aria-live="polite">
        {list.length} รายการ
      </p>

      {list.length === 0 ? (
        <div className="admin-empty">
          <p>ยังไม่มีผู้ติดต่อ{kind !== 'all' || status !== 'all' || q ? 'ที่ตรงกับตัวกรองนี้' : ''}</p>
          <p>
            ลองส่งฟอร์มที่ <Link to="/contact">หน้าติดต่อเรา</Link> ในเบราว์เซอร์นี้ หรือกด “เติมข้อมูลตัวอย่าง” ด้านบน
          </p>
        </div>
      ) : (
        <div className="admin-table-wrap admin-table-wrap--cards">
          <table className="admin-table admin-table--cards">
            <caption className="sr-only">ผู้ติดต่อจากฟอร์มบนเว็บ ใหม่สุดก่อน</caption>
            <thead>
              <tr>
                <th scope="col">วันที่</th>
                <th scope="col">ฟอร์ม</th>
                <th scope="col">ผู้ติดต่อ</th>
                <th scope="col">ติดต่อกลับ</th>
                <th scope="col">เรื่อง</th>
                <th scope="col">สถานะ</th>
              </tr>
            </thead>
            <tbody>
              {list.map((s) => {
                const open = openId === s.id
                return (
                  <tr key={s.id} className={s.handled ? 'is-done' : undefined}>
                    <td className="admin-table__date">
                      {when(s.at)}
                      <span className="admin-ref">{reference(s)}</span>
                    </td>
                    <td>
                      <span className={`admin-tag admin-tag--${s.kind}`}>{FORM_KIND[s.kind]}</span>
                      {s.lang === 'en' && <span className="admin-tag">EN</span>}
                      {s.sample && <span className="admin-tag admin-tag--sample">ตัวอย่าง</span>}
                    </td>
                    <td>
                      <strong>{s.fields.name}</strong>
                      {(s.fields.company || s.fields.org) && <span className="admin-sub">{s.fields.company || s.fields.org}</span>}
                    </td>
                    <td className="admin-table__contact" data-label="ติดต่อกลับ">
                      {s.fields.phone && <a href={`tel:${s.fields.phone.replace(/[^0-9+]/g, '')}`}>{s.fields.phone}</a>}
                      {s.fields.email && <a href={`mailto:${s.fields.email}`}>{s.fields.email}</a>}
                      {s.fields.line && <span>LINE {s.fields.line}</span>}
                      {s.marketingOptIn && <span className="admin-sub">ยินยอมรับข่าวสาร</span>}
                    </td>
                    <td className="admin-table__what" data-label="เรื่อง">
                      <p>{summary(s)}</p>
                      <button type="button" className="linklike" aria-expanded={open} onClick={() => setOpenId(open ? null : s.id)}>
                        {open ? 'ซ่อนรายละเอียด' : 'ดูรายละเอียด'}
                      </button>
                      {open && (
                        <dl className="admin-detail">
                          {Object.entries(s.fields)
                            .filter(([, v]) => v)
                            .map(([k, v]) => (
                              <div key={k}>
                                <dt>{FIELD_LABEL[k] ?? k}</dt>
                                <dd>{v}</dd>
                              </div>
                            ))}
                        </dl>
                      )}
                    </td>
                    <td className="admin-table__status">
                      {canEdit ? (
                        <label className="admin-check">
                          <input type="checkbox" checked={!!s.handled} onChange={() => toggle(s.id)} />
                          <span>ตอบแล้ว</span>
                        </label>
                      ) : (
                        <span>{s.handled ? 'ตอบแล้ว' : 'ยังไม่ตอบ'}</span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

const PERIODS = [
  { days: 7, label: '7 วัน' },
  { days: 30, label: '30 วัน' },
  { days: 0, label: 'ทั้งหมด' },
]

function ClickTable({ title, id, rows, clicks, kind, days }: { title: string; id: string; rows: { id: string; name: string; meta: string }[]; clicks: Click[]; kind: ClickKind; days: number }) {
  const inPeriod = countClicks(clicks, kind, days || undefined)
  const total = countClicks(clicks, kind)
  const last = new Map<string, string>()
  for (const c of clicks) if (c.kind === kind && (!last.has(c.id) || c.at > last.get(c.id)!)) last.set(c.id, c.at)
  const known = new Set(rows.map((r) => r.id))
  // a click on a partner that has since been removed still counts, under its id
  const all = [...rows, ...[...total.keys()].filter((k) => !known.has(k)).map((k) => ({ id: k, name: k, meta: 'ไม่อยู่ในรายชื่อแล้ว' }))]
  const sorted = all.sort((a, b) => (inPeriod.get(b.id) ?? 0) - (inPeriod.get(a.id) ?? 0) || (total.get(b.id) ?? 0) - (total.get(a.id) ?? 0))
  const max = Math.max(1, ...sorted.map((r) => inPeriod.get(r.id) ?? 0))
  const sum = sorted.reduce((n, r) => n + (inPeriod.get(r.id) ?? 0), 0)
  const period = PERIODS.find((p) => p.days === days)!.label

  return (
    <div className="admin-block">
      <h3 id={id}>{title}</h3>
      {/* focusable so keyboard users can scroll a wide table on a small screen */}
      <div className="admin-table-wrap admin-table-wrap--cards" tabIndex={0} role="region" aria-labelledby={id}>
        <table className="admin-table admin-table--clicks admin-table--cards" aria-labelledby={id}>
          <thead>
            <tr>
              <th scope="col">ปลายทาง</th>
              <th scope="col" className="num">
                คลิก ({period})
              </th>
              <th scope="col" className="admin-table__bar-col">
                <span className="sr-only">สัดส่วน</span>
              </th>
              <th scope="col" className="num">
                ทั้งหมด
              </th>
              <th scope="col">คลิกล่าสุด</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => {
              const n = inPeriod.get(r.id) ?? 0
              return (
                <tr key={r.id}>
                  <th scope="row">
                    {r.name}
                    <span className="admin-sub">{r.meta}</span>
                  </th>
                  <td className="num admin-table__count" data-label={`คลิก (${period})`}>
                    {n.toLocaleString('th-TH')}
                  </td>
                  <td className="admin-table__bar-col">
                    <span className="admin-meter" style={{ width: `${(n / max) * 100}%` }} />
                  </td>
                  <td className="num" data-label="ทั้งหมด">
                    {(total.get(r.id) ?? 0).toLocaleString('th-TH')}
                  </td>
                  <td data-label="คลิกล่าสุด">{last.has(r.id) ? when(last.get(r.id)!) : '-'}</td>
                </tr>
              )
            })}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">รวม</th>
              <td className="num admin-table__count" data-label={`คลิก (${period})`}>
                {sum.toLocaleString('th-TH')}
              </td>
              <td className="admin-table__bar-col" />
              <td className="num" data-label="ทั้งหมด">
                {[...total.values()].reduce((a, b) => a + b, 0).toLocaleString('th-TH')}
              </td>
              <td className="admin-table__empty" />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}

function Clicks({ clicks, canEdit }: { clicks: Click[]; canEdit: boolean }) {
  const [days, setDays] = useState(30)
  const region = (id: string) => REGIONS.find((r) => r.id === id)?.name.th ?? ''

  function exportCsv() {
    const rows: (string | number)[][] = [['ประเภท', 'ปลายทาง', 'วันที่', 'จากหน้า', 'ตัวอย่าง']]
    for (const c of [...clicks].reverse()) {
      const name = c.kind === 'partner' ? (PARTNERS.find((p) => p.id === c.id)?.name.th ?? c.id) : (BUY_CHANNELS.find((b) => b.id === c.id)?.name ?? c.id)
      rows.push([c.kind === 'partner' ? 'พาร์ทเนอร์' : 'ร้านออนไลน์', name, when(c.at), c.from, c.sample ? 'ใช่' : ''])
    }
    downloadCsv(`clicks-${new Date().toISOString().slice(0, 10)}.csv`, rows)
  }

  return (
    <section aria-labelledby="clicks-title">
      <div className="admin-head">
        <h2 id="clicks-title">จำนวนคลิกพาร์ทเนอร์</h2>
        {canEdit && clicks.length > 0 && (
          <button type="button" className="btn btn--ghost btn--small" onClick={exportCsv}>
            ดาวน์โหลด CSV
          </button>
        )}
      </div>
      <p className="admin-lead">
        นับทุกครั้งที่ผู้เข้าชมกดลิงก์ออกไปเว็บไซต์ของพาร์ทเนอร์ (หน้าพาร์ทเนอร์) และร้านออนไลน์ (หน้าสินค้าและหน้าสาขา) แบบไม่ระบุตัวตน
      </p>
      <div className="chips admin-period" role="group" aria-label="ช่วงเวลา">
        {PERIODS.map((p) => (
          <button key={p.days} type="button" className="chip" aria-pressed={days === p.days} onClick={() => setDays(p.days)}>
            {p.label}
          </button>
        ))}
      </div>
      <ClickTable
        id="t-partners"
        title="พาร์ทเนอร์"
        kind="partner"
        days={days}
        clicks={clicks}
        rows={PARTNERS.map((p) => ({ id: p.id, name: p.name.th, meta: `${PARTNER_TYPE[p.type].th} · ${region(p.region)}` }))}
      />
      <ClickTable
        id="t-buy"
        title="ร้านออนไลน์ (ช่องทางซื้อ)"
        kind="buy"
        days={days}
        clicks={clicks}
        rows={BUY_CHANNELS.map((c) => ({ id: c.id, name: c.name, meta: c.note.th }))}
      />
    </section>
  )
}

function Content({ role }: { role: Role }) {
  const missingProducts = PRODUCTS.filter((p) => !PRODUCTS_EN[p.slug])
  const missingArticles = ARTICLES.filter((a) => !ARTICLES_EN[a.slug])
  return (
    <section aria-labelledby="content-title">
      <div className="admin-head">
        <h2 id="content-title">สินค้าและเนื้อหา</h2>
      </div>

      <div className="admin-grid">
        <div className="admin-card">
          <h3>อัปเดตสินค้าและเนื้อหา</h3>
          <p className="admin-sub">ทีมเว็บ · เฟสนี้</p>
          <p>ทีมเว็บแก้ข้อมูลในโค้ดแล้ว deploy ใหม่ ไฟล์ภาษาไทยและภาษาอังกฤษแยกกัน ชื่อไฟล์เหมือนกัน</p>
          <ul className="admin-files">
            <li>
              สินค้า <code>src/data/products.ts</code> · <code>src/data/en/products.ts</code>
            </li>
            <li>
              บทความและข่าว <code>src/data/articles.ts</code> · <code>src/data/en/articles.ts</code>
            </li>
            <li>
              กับข้าว <code>src/data/dishes.ts</code> · <code>src/data/en/dishes.ts</code>
            </li>
            <li>
              สาขา จุดจำหน่าย ร้านออนไลน์ <code>src/data/locations.ts</code>
            </li>
            <li>
              พาร์ทเนอร์ <code>src/data/partners.ts</code> · ผลงาน <code>src/data/works.ts</code>
            </li>
          </ul>
          <p>
            ก่อน deploy รัน <code>npm test</code> ระบบจะเตือนถ้าภาษาอังกฤษไม่ครบ หรือคำบรรยายสาโทมีคำต้องห้ามตามกฎหมาย
          </p>
          <dl className="admin-stats">
            <div>
              <dt>สินค้า</dt>
              <dd>
                {PRODUCTS.length} รายการ
                {(['sato', 'soft', 'merch'] as const).map((k) => (
                  <span key={k} className="admin-sub">
                    {kindLabel(k)} {PRODUCTS.filter((p) => p.kind === k).length}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>บทความและข่าว</dt>
              <dd>
                {ARTICLES.length} เรื่อง
                <span className="admin-sub">ข่าว {ARTICLES.filter((a) => a.category === 'news').length}</span>
              </dd>
            </div>
            <div>
              <dt>ภาษาอังกฤษ</dt>
              <dd>
                {missingProducts.length + missingArticles.length === 0
                  ? 'ครบทุกรายการ'
                  : `ขาด ${[...missingProducts.map((p) => p.name), ...missingArticles.map((a) => a.title)].join(', ')}`}
              </dd>
            </div>
          </dl>
        </div>

        <div className="admin-card admin-card--phase2" aria-describedby="phase2-note">
          <h3>จัดการสินค้าเอง</h3>
          <p className="admin-sub">
            <span className="admin-tag admin-tag--phase2">เฟส 2</span> แอดมิน{SITE.brand}
          </p>
          <p id="phase2-note">
            ในเฟส 2 แอดมินของบริษัทจะเพิ่ม แก้ไข ซ่อน และเรียงสินค้าได้เองจากหน้านี้ พร้อมข้อความทั้งสองภาษา โดยไม่ต้องรอทีมเว็บ ต้องมีระบบหลังบ้านจริง (ฐานข้อมูลและการเข้าสู่ระบบ) ก่อนเปิดใช้
          </p>
          <ul className="admin-files">
            <li>เพิ่มสินค้าใหม่ ใส่ข้อมูลไทยและอังกฤษ</li>
            <li>แก้ข้อมูลและรูป ซ่อนสินค้าที่หมด</li>
            <li>ระบบตรวจคำต้องห้ามสำหรับสาโทก่อนบันทึก</li>
          </ul>
          <button type="button" className="btn btn--primary btn--small" disabled>
            เพิ่มสินค้า (เฟส 2)
          </button>
          {role === 'admin' && <p className="admin-sub">ตอนนี้แจ้งรายการที่ต้องการแก้ให้ทีมเว็บทาง LINE หรืออีเมลก่อน</p>}
        </div>
      </div>
    </section>
  )
}

function Dashboard({ role, onOut }: { role: Role; onOut: () => void }) {
  const { inbox, clicks, saveInbox, saveClicks } = useBackOfficeData()
  const canEdit = role === 'web'
  const [confirmClear, setConfirmClear] = useState(false)
  const open = inbox.filter((s) => !s.handled).length
  const partner30 = [...countClicks(clicks, 'partner', 30).values()].reduce((a, b) => a + b, 0)
  const buy30 = [...countClicks(clicks, 'buy', 30).values()].reduce((a, b) => a + b, 0)
  const hasSample = inbox.some((s) => s.sample) || clicks.some((c) => c.sample)

  function seed() {
    saveInbox([...inbox.filter((s) => !s.sample), ...sampleSubmissions()].sort((a, b) => a.at.localeCompare(b.at)))
    saveClicks([...clicks.filter((c) => !c.sample), ...sampleClicks()].sort((a, b) => a.at.localeCompare(b.at)))
  }
  function removeSample() {
    saveInbox(inbox.filter((s) => !s.sample))
    saveClicks(clicks.filter((c) => !c.sample))
  }
  function clearAll() {
    if (!confirmClear) {
      setConfirmClear(true)
      return
    }
    saveInbox([])
    saveClicks([])
    setConfirmClear(false)
  }

  return (
    <div className="admin">
      <header className="admin-bar">
        <div className="admin-wrap admin-bar__inner">
          <p className="admin-bar__brand">
            {SITE.brand} <span>หลังบ้าน</span>
          </p>
          <nav aria-label="หลังบ้าน" className="admin-nav">
            <NavLink to="/admin" end>
              ผู้ติดต่อ
            </NavLink>
            <NavLink to="/admin/clicks">คลิกพาร์ทเนอร์</NavLink>
            <NavLink to="/admin/content">สินค้าและเนื้อหา</NavLink>
          </nav>
          <p className="admin-bar__who">
            <span className="admin-tag">{ROLES[role].name}</span>
            <Link to="/">ดูหน้าเว็บ</Link>
            <button type="button" className="linklike" onClick={onOut}>
              ออกจากระบบ
            </button>
          </p>
        </div>
      </header>

      <main className="admin-wrap admin-main" id="main">
        <h1 className="sr-only">หลังบ้าน{SITE.brand}</h1>
        <p className="admin-notice">
          เว็บต้นแบบ: ข้อมูลในหน้านี้มาจากฟอร์มและการคลิกในเบราว์เซอร์นี้เท่านั้น ระบบจริงจะส่งข้อมูลเข้าเซิร์ฟเวอร์ของบริษัท
          {role === 'admin' && ' สิทธิ์แอดมินในเฟสนี้ดูรายงานได้อย่างเดียว'}
        </p>

        <ul className="admin-tiles">
          <li>
            <span className="admin-tiles__n">{inbox.length.toLocaleString('th-TH')}</span>
            <span>ผู้ติดต่อทั้งหมด</span>
            <span className="admin-sub">ยังไม่ตอบ {open.toLocaleString('th-TH')}</span>
          </li>
          <li>
            <span className="admin-tiles__n">{partner30.toLocaleString('th-TH')}</span>
            <span>คลิกไปพาร์ทเนอร์</span>
            <span className="admin-sub">30 วันล่าสุด</span>
          </li>
          <li>
            <span className="admin-tiles__n">{buy30.toLocaleString('th-TH')}</span>
            <span>คลิกไปร้านออนไลน์</span>
            <span className="admin-sub">30 วันล่าสุด</span>
          </li>
        </ul>

        {canEdit && (
          <div className="admin-tools">
            <button type="button" className="btn btn--ghost btn--small" onClick={seed}>
              เติมข้อมูลตัวอย่าง
            </button>
            {hasSample && (
              <button type="button" className="btn btn--ghost btn--small" onClick={removeSample}>
                ลบข้อมูลตัวอย่าง
              </button>
            )}
            {(inbox.length > 0 || clicks.length > 0) && (
              <button type="button" className="btn btn--ghost btn--small admin-tools__danger" onClick={clearAll} onBlur={() => setConfirmClear(false)}>
                {confirmClear ? 'กดอีกครั้งเพื่อล้างทั้งหมด' : 'ล้างข้อมูลทั้งหมด'}
              </button>
            )}
          </div>
        )}

        <Routes>
          <Route index element={<Contacts inbox={inbox} canEdit={canEdit} save={saveInbox} />} />
          <Route path="clicks" element={<Clicks clicks={clicks} canEdit={canEdit} />} />
          <Route path="content" element={<Content role={role} />} />
          <Route path="*" element={<Contacts inbox={inbox} canEdit={canEdit} save={saveInbox} />} />
        </Routes>
      </main>
    </div>
  )
}

export default function AdminPage() {
  const [role, setRole] = useState<Role | null>(readRole)

  useEffect(() => {
    document.documentElement.lang = 'th'
    document.title = `หลังบ้าน | ${SITE.brand}`
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex, nofollow'
    document.head.appendChild(robots)
    return () => robots.remove()
  }, [])

  function out() {
    try {
      sessionStorage.removeItem(SESSION_KEY)
    } catch {
      /* ignore */
    }
    setRole(null)
  }

  return role ? <Dashboard role={role} onOut={out} /> : <Login onIn={setRole} />
}
