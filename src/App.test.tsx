import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { AppProviders, AppRoutes } from './App'
import type { Audience } from './lib/types'

function renderAt(path: string, audience?: Audience | null) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppProviders audience={audience}>
        <AppRoutes />
      </AppProviders>
    </MemoryRouter>,
  )
}

const thisYearBE = new Date().getFullYear() + 543

describe('age check', () => {
  it('asks for the birth year first and lets an adult see the sato', async () => {
    renderAt('/', null)
    const dialog = screen.getByRole('dialog', { name: 'สบายดีบ่' })
    await userEvent.selectOptions(within(dialog).getByLabelText('ปีเกิด (พ.ศ.)'), String(thisYearBE - 30))
    await userEvent.click(within(dialog).getByRole('button', { name: 'เข้าเว็บ' }))
    expect(screen.queryByRole('dialog', { name: 'สบายดีบ่' })).not.toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'สาโท' })).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem('waanjai.age')!).status).toBe('adult')
  })

  it('asks for day and month only for someone turning 20 this year', async () => {
    renderAt('/', null)
    await userEvent.selectOptions(screen.getByLabelText('ปีเกิด (พ.ศ.)'), String(thisYearBE - 20))
    expect(screen.getByLabelText('วันที่')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'เข้าเว็บ' }))
    expect(screen.getByRole('alert')).toHaveTextContent('ขอวันและเดือนเกิดด้วย')
  })

  it('a minor gets Thung Hom and merch, never the sato tab', async () => {
    renderAt('/', null)
    await userEvent.selectOptions(screen.getByLabelText('ปีเกิด (พ.ศ.)'), String(thisYearBE - 15))
    await userEvent.click(screen.getByRole('button', { name: 'เข้าเว็บ' }))
    expect(screen.queryByRole('tab', { name: 'สาโท' })).not.toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'ทุ่งหอม' })).toHaveAttribute('aria-selected', 'true')
  })
})

describe('minors on sato pages', () => {
  it('a sato product page shows the age notice instead', () => {
    renderAt('/products/sato-rd6', 'minor')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('หน้านี้สำหรับผู้มีอายุ 20 ปีขึ้นไป')
    expect(screen.queryByText('8% โดยปริมาตร')).not.toBeInTheDocument()
  })

  it('a non-alcoholic product page works and can be shared', () => {
    renderAt('/products/mak-mao-soda', 'minor')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('หมากเม่าโซดา')
    expect(screen.getByText('แชร์ให้เสี่ยว')).toBeInTheDocument()
  })
})

describe('sato product page for adults', () => {
  it('shows the statutory warning, the woven signature instead of a bottle, and no share or price', () => {
    renderAt('/products/sato-rd6', 'adult')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('สาโทข้าวเหนียว กข6')
    expect(screen.getAllByLabelText('คำเตือน').length).toBeGreaterThan(0)
    expect(screen.getByRole('img', { name: 'ลายประจำตัวของสาโทข้าวเหนียว กข6' })).toBeInTheDocument()
    expect(screen.queryByText('แชร์ให้เสี่ยว')).not.toBeInTheDocument()
    expect(screen.queryByText(/บาท/)).not.toBeInTheDocument()
  })
})

describe('cookie consent', () => {
  it('shows after the age check, rejects with one click and logs the choice', async () => {
    renderAt('/', 'adult')
    const banner = screen.getByRole('region', { name: 'คุกกี้บนเว็บนี้' })
    await userEvent.click(within(banner).getByRole('button', { name: 'ปฏิเสธที่ไม่จำเป็น' }))
    expect(screen.queryByRole('region', { name: 'คุกกี้บนเว็บนี้' })).not.toBeInTheDocument()
    const stored = JSON.parse(localStorage.getItem('waanjai.consent')!)
    expect(stored.choices).toEqual({ analytics: false, marketing: false, external: false })
    expect(JSON.parse(localStorage.getItem('waanjai.consent-log')!)).toHaveLength(1)
  })

  it('keeps the map off until external content is allowed', () => {
    renderAt('/contact', 'adult')
    expect(screen.queryByTitle(/แผนที่/)).not.toBeInTheDocument()
    expect(screen.getByText(/จะแสดงเมื่อคุณอนุญาตเนื้อหาจากภายนอก/)).toBeInTheDocument()
  })
})

describe('forms', () => {
  it('the contact form needs the required fields and the privacy acknowledgement', async () => {
    renderAt('/contact', 'adult')
    await userEvent.click(screen.getByRole('button', { name: 'ส่งข้อความ' }))
    expect(screen.getByText('กรอกชื่อ')).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText(/^ชื่อ/), 'ทดสอบ')
    await userEvent.type(screen.getByLabelText(/^อีเมล/), 'test@example.com')
    await userEvent.selectOptions(screen.getByLabelText(/^หัวข้อ/), 'สอบถามสินค้า')
    await userEvent.type(screen.getByLabelText(/^ข้อความ/), 'สวัสดี')
    await userEvent.click(screen.getByRole('button', { name: 'ส่งข้อความ' }))
    expect(screen.getByText('ติ๊กรับทราบประกาศความเป็นส่วนตัวก่อนส่ง')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('checkbox', { name: /ประกาศความเป็นส่วนตัว/ }))
    await userEvent.click(screen.getByRole('button', { name: 'ส่งข้อความ' }))
    expect(screen.getByRole('status')).toHaveTextContent('ส่งข้อความแล้ว')
    const inbox = JSON.parse(localStorage.getItem('waanjai.inbox')!)
    expect(inbox[0].marketingOptIn).toBe(false)
  })
})

describe('Thai and English (UC03)', () => {
  it('serves English under /en with an English menu, and links back to the same Thai page', () => {
    renderAt('/en/contact', 'adult')
    expect(document.documentElement.lang).toBe('en')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Contact us')
    const menu = screen.getAllByRole('navigation', { name: 'Main menu' })[0]
    expect(within(menu).getByRole('link', { name: 'Where to buy' })).toHaveAttribute('href', '/en/locations')
    const langs = screen.getByRole('group', { name: 'Language' })
    expect(within(langs).getByRole('link', { name: 'ไทย' })).toHaveAttribute('href', '/contact')
    expect(within(langs).getByRole('link', { name: 'EN' })).toHaveAttribute('aria-current', 'true')
  })

  it('shows English product text with the Thai statutory warning kept in Thai', () => {
    renderAt('/en/products/sato-rd6', 'adult')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Sato RD6')
    const warning = screen.getAllByLabelText('Warning')[0]
    expect(warning).toHaveTextContent('สุรา')
    expect(warning).toHaveTextContent(/Alcohol can cause/)
  })
})

describe('branches and where to buy (UC06, UC08)', () => {
  it('lists branches, points of sale and online shops, and never shows the sato to minors', () => {
    renderAt('/locations', 'minor')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('สาขาและจุดจำหน่าย')
    expect(screen.getByRole('heading', { name: 'สาขาถนนศรีจันทร์' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'สาโท' })).not.toBeInTheDocument()
    expect(screen.queryByText(/ขายเครื่องดื่มแอลกอฮอล์/)).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Shopee/ })).toBeInTheDocument()
  })

  it('filters points of sale by product from the address, and counts shop clicks', async () => {
    renderAt('/locations?kind=sato', 'adult')
    expect(screen.getByRole('button', { name: 'สาโท' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.queryByRole('heading', { name: /ร้านลาบหน้าตลาด/ })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /ร้านอาหารอีสานริมบึง/ })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('link', { name: /Shopee/ }))
    const clicks = JSON.parse(localStorage.getItem('waanjai.clicks')!)
    expect(clicks).toMatchObject([{ kind: 'buy', id: 'shopee', from: '/locations' }])
  })
})

describe('partners (UC09)', () => {
  it('links out to each partner and counts the click', async () => {
    renderAt('/partners', 'adult')
    const links = screen.getAllByRole('link', { name: /ไปที่เว็บไซต์/ })
    expect(links[0]).toHaveAttribute('href', 'https://example.com/?partner=sample-kkn')
    expect(links[0]).toHaveAttribute('target', '_blank')
    await userEvent.click(links[0])
    await userEvent.click(links[0])
    const clicks = JSON.parse(localStorage.getItem('waanjai.clicks')!)
    expect(clicks).toHaveLength(2)
    expect(clicks[0]).toMatchObject({ kind: 'partner', id: 'sample-kkn', from: '/partners' })
  })
})

describe('back office (UC13, UC14)', () => {
  it('asks for a PIN, then shows contacts and partner clicks to the web team', async () => {
    localStorage.setItem(
      'waanjai.inbox',
      JSON.stringify([{ id: 'contact-abc1', kind: 'contact', at: new Date().toISOString(), fields: { name: 'ทดสอบ หลังบ้าน', email: 't@example.com', topic: 'สอบถามสินค้า', message: 'สวัสดี' }, marketingOptIn: false }]),
    )
    localStorage.setItem(
      'waanjai.clicks',
      JSON.stringify([
        { kind: 'partner', id: 'sample-bkk', at: new Date().toISOString(), from: '/partners' },
        { kind: 'partner', id: 'sample-bkk', at: new Date().toISOString(), from: '/en/partners' },
      ]),
    )
    renderAt('/admin')
    expect(await screen.findByRole('heading', { name: 'เข้าสู่หลังบ้าน' })).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument() // no age gate in the back office
    await userEvent.type(screen.getByLabelText('PIN'), '9999')
    await userEvent.click(screen.getByRole('button', { name: 'เข้าสู่ระบบ' }))
    expect(screen.getByRole('alert')).toHaveTextContent('PIN ไม่ถูกต้อง')
    await userEvent.clear(screen.getByLabelText('PIN'))
    await userEvent.type(screen.getByLabelText('PIN'), '1111')
    await userEvent.click(screen.getByRole('button', { name: 'เข้าสู่ระบบ' }))

    const table = screen.getByRole('table', { name: /ผู้ติดต่อ/ })
    expect(within(table).getByText('ทดสอบ หลังบ้าน')).toBeInTheDocument()
    await userEvent.click(within(table).getByRole('checkbox', { name: 'ตอบแล้ว' }))
    expect(JSON.parse(localStorage.getItem('waanjai.inbox')!)[0].handled).toBe(true)

    await userEvent.click(screen.getByRole('link', { name: 'คลิกพาร์ทเนอร์' }))
    const partners = screen.getByRole('table', { name: 'พาร์ทเนอร์' })
    const row = within(partners).getByRole('row', { name: /เสี่ยวดิสทริบิวชั่น/ })
    expect(within(row).getAllByRole('cell')[0]).toHaveTextContent('2')
  })

  it('gives the company admin a read-only view and shows product management as phase 2', async () => {
    sessionStorage.setItem('waanjai.admin', 'admin')
    renderAt('/admin/content')
    expect(await screen.findByRole('heading', { name: 'จัดการสินค้าเอง' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'เพิ่มสินค้า (เฟส 2)' })).toBeDisabled()
    expect(screen.queryByRole('button', { name: 'เติมข้อมูลตัวอย่าง' })).not.toBeInTheDocument()
  })
})
