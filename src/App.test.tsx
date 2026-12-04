import { describe, expect, it, beforeEach } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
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

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
  document.documentElement.dataset.theme = '1'
})

describe('multi-theme portal and /1 /2 /3 routing', () => {
  it('renders the 3-theme chooser portal at / with links to /1/, /2/, and /3/', () => {
    renderAt('/', null)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('เลือกชมเว็บไซต์ตัวอย่าง 3 แนวทาง')
    expect(screen.getByRole('link', { name: 'เปิดธีม /1' })).toHaveAttribute('href', '/1/')
    expect(screen.getByRole('link', { name: 'เปิดธีม /2' })).toHaveAttribute('href', '/2/')
    expect(screen.getByRole('link', { name: 'เปิดธีม /3' })).toHaveAttribute('href', '/3/')
  })

  it('sets data-theme=1, 2, 3 and keeps navigation scoped inside the active theme', async () => {
    renderAt('/2/story/', 'adult')
    expect(document.documentElement.dataset.theme).toBe('2')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('เรื่องราวของเรา')
    await userEvent.click(screen.getByRole('button', { name: 'เปิดเมนูหลัก' }))
    const nav = screen.getByRole('navigation', { name: 'เมนูหลัก' })
    expect(within(nav).getByRole('link', { name: 'จับคู่เครื่องดื่ม' })).toHaveAttribute('href', '/2/pairing/')

    const switcher = screen.getByRole('navigation', { name: 'สลับธีมตัวอย่าง' })
    expect(within(switcher).getByRole('link', { name: '/3' })).toHaveAttribute('href', '/3/story/')
    await userEvent.click(within(switcher).getByRole('link', { name: '/3' }))
    expect(document.documentElement.dataset.theme).toBe('3')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('เรื่องราวของเรา')
  })

  it('redirects legacy unprefixed paths like /story/ to /1/story/', () => {
    renderAt('/story/', 'adult')
    expect(document.documentElement.dataset.theme).toBe('1')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('เรื่องราวของเรา')
  })
})

describe('age gate and redirect flow across themes', () => {
  it('shows the standalone age gate at /1/ without header or footer', () => {
    renderAt('/1/', null)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('ก่อนเข้าชมเว็บไซต์')
    expect(screen.getByRole('button', { name: 'อายุ 20 ปีขึ้นไป' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'อายุต่ำกว่า 20 ปี' })).toBeInTheDocument()
    expect(screen.queryByRole('banner')).not.toBeInTheDocument()
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument()
  })

  it('redirects unverified visitors from /3/story/ to /3/ and returns them to /3/story/ after confirming age', async () => {
    renderAt('/3/story/', null)
    expect(document.documentElement.dataset.theme).toBe('3')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('ก่อนเข้าชมเว็บไซต์')
    await userEvent.click(screen.getByRole('button', { name: 'อายุ 20 ปีขึ้นไป' }))
    expect(document.documentElement.dataset.theme).toBe('3')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('เรื่องราวของเรา')
    expect(JSON.parse(localStorage.getItem('waanjai.age')!).status).toBe('adult')
  })

  it('routes under-20 visitors on /2/ to /2/home/ and hides alcoholic category', async () => {
    renderAt('/2/', null)
    await userEvent.click(screen.getByRole('button', { name: 'อายุต่ำกว่า 20 ปี' }))
    expect(document.documentElement.dataset.theme).toBe('2')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('บ้านหวานใจ ในแบบที่อยากเล่า')
    expect(screen.queryByText('สาโทมีแอลกอฮอล์')).not.toBeInTheDocument()
    expect(screen.getByText('ชุดหมักสาโท')).toBeInTheDocument()
  })

  it('shows all 4 categories, individual product slots, and K2 warning on /1/products/ for adult and filters for minor', () => {
    const { unmount } = renderAt('/1/products/', 'adult')
    expect(screen.getByText('แสดงครบทั้งสี่หมวดสำหรับอายุ 20 ปีขึ้นไป')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'สาโทมีแอลกอฮอล์' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'ชุดหมักสาโท' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'สินค้าวัฒนธรรมอีสาน' })).toBeInTheDocument()
    expect(screen.getAllByLabelText('คำเตือน').length).toBeGreaterThan(0)
    unmount()

    renderAt('/1/products/', 'minor')
    expect(screen.getByText('แสดงเฉพาะหมวดไม่มีแอลกอฮอล์ ชุดหมัก และสินค้าวัฒนธรรม')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'สาโทมีแอลกอฮอล์' })).not.toBeInTheDocument()
  })
})

describe('Excel client-handover pages and interactions', () => {
  it('renders /1/branches/ with outlet type filter (E1) and pending Google Maps buttons (E2)', async () => {
    renderAt('/1/branches/', 'adult')
    expect(screen.getAllByRole('button', { name: /เปิดแผนที่ Google Maps/ })).toHaveLength(3)
    await userEvent.click(screen.getByRole('button', { name: 'โรงแรม' }))
    expect(screen.getAllByRole('button', { name: /เปิดแผนที่ Google Maps/ })).toHaveLength(1)
  })

  it('renders /2/news/ and opens /2/news/sample-3/ full article template (G1)', async () => {
    renderAt('/2/news/', 'adult')
    await userEvent.click(screen.getByRole('button', { name: 'โหลดบทความเพิ่ม' }))
    expect(screen.getByRole('status')).toHaveTextContent('ยังไม่มีบทความจริงให้โหลดเพิ่ม ข้อมูลบทความรอการยืนยัน')

    const links = screen.getAllByRole('link', { name: 'อ่านเนื้อหาเต็ม (ตัวอย่าง)' })
    await userEvent.click(links[0])
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('หัวข้อบทความตัวอย่าง 3')
  })

  it('renders /3/privacy/ and PDPA cookie banner (I2/I3)', async () => {
    renderAt('/3/privacy/', 'adult')
    expect(document.documentElement.dataset.theme).toBe('3')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('นโยบายความเป็นส่วนตัวและคุกกี้')
    const banner = screen.getByRole('region', { name: /คุกกี้และข้อมูลส่วนบุคคล/ })
    await userEvent.click(within(banner).getByRole('button', { name: 'ปฏิเสธที่ไม่จำเป็น' }))
    expect(screen.queryByRole('region', { name: /คุกกี้และข้อมูลส่วนบุคคล/ })).not.toBeInTheDocument()
  })

  it('supports bilingual English routes inside any theme (/2/en/story/) (J1)', () => {
    renderAt('/2/en/story/', 'adult')
    expect(document.documentElement.dataset.theme).toBe('2')
    expect(document.documentElement.lang).toBe('en')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Our story')
    const langGroup = screen.getByRole('group', { name: 'Language' })
    expect(within(langGroup).getByRole('link', { name: 'EN' })).toHaveAttribute('aria-current', 'true')
    expect(within(langGroup).getByRole('link', { name: 'ไทย' })).toHaveAttribute('href', '/2/story/')
  })
})

describe('contact form validation and demo submission (I1/I2/A2/A3)', () => {
  it('validates fields and saves local demo submissions on /1/contact/', async () => {
    renderAt('/1/contact/', 'adult')
    expect(screen.getByText('เวลาทำการ [A2]')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'บันทึกข้อมูลตัวอย่าง' }))
    expect(screen.getByText('กรุณากรอกชื่อ')).toBeInTheDocument()

    await userEvent.type(screen.getByLabelText('ชื่อ (จำเป็น)'), 'ทดสอบ ระบบ')
    await userEvent.type(screen.getByLabelText('อีเมล (จำเป็น)'), 'test@example.com')
    await userEvent.type(screen.getByLabelText('เบอร์โทรศัพท์ (ไม่บังคับ)'), '0812345678')
    await userEvent.type(screen.getByLabelText('ข้อความ (จำเป็น)'), 'ข้อความทดสอบระบบความยาวเกินสิบตัวอักษร')
    await userEvent.click(screen.getByRole('button', { name: 'บันทึกข้อมูลตัวอย่าง' }))
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('บันทึกข้อมูลตัวอย่างในเครื่องเรียบร้อยแล้ว ไม่มีการส่งอีเมล')
    })
  })
})

describe('drink pairing feature across themes (/1/pairing/, /3/en/pairing/)', () => {
  it('matches dishes in Thai & English for adults, and hides sato for minors', async () => {
    const { unmount } = renderAt('/1/pairing/', 'adult')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('จับคู่เครื่องดื่ม')
    await userEvent.click(screen.getByRole('radio', { name: 'ไก่ย่าง' }))
    expect(screen.getByText('ตะไคร้ใบเตยโซดา')).toBeInTheDocument()
    unmount()

    const { unmount: u2 } = renderAt('/3/en/pairing/', 'adult')
    expect(document.documentElement.dataset.theme).toBe('3')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Drink pairing')
    expect(screen.getByRole('heading', { name: 'Sato' })).toBeInTheDocument()
    u2()

    renderAt('/2/pairing/', 'minor')
    const main = screen.getByRole('main')
    expect(within(main).queryByRole('heading', { name: 'สาโท' })).not.toBeInTheDocument()
  })
})
