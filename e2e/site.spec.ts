import { expect, test, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const PAGES = [
  '/',
  '/products',
  '/products/sato-rd6',
  '/products/mak-mao-soda',
  '/products/khit-tee',
  '/pairing',
  '/articles',
  '/articles/phuk-siao',
  '/articles/what-is-sato',
  '/catering',
  '/partners',
  '/story',
  '/locations',
  '/locations?kind=sato',
  '/contact',
  '/privacy',
  '/nope',
]

/** English pages (UC03); minors get the ones that change with age */
const PAGES_EN = {
  adult: [
    '/en',
    '/en/products',
    '/en/products/sato-rd6',
    '/en/products/khit-tee',
    '/en/pairing',
    '/en/articles',
    '/en/articles/what-is-sato',
    '/en/catering',
    '/en/partners',
    '/en/story',
    '/en/locations',
    '/en/contact',
    '/en/privacy',
    '/en/nope',
  ],
  minor: ['/en', '/en/products', '/en/products/sato-rd6', '/en/locations', '/en/articles/phuk-siao'],
}

/** Skip the age check and cookie banner by answering them in storage before the page loads */
async function as(page: Page, status: 'adult' | 'minor', consent = true) {
  await page.addInitScript(
    ([s, c]) => {
      localStorage.setItem('waanjai.age', JSON.stringify({ status: s, at: new Date().toISOString() }))
      if (c)
        localStorage.setItem(
          'waanjai.consent',
          JSON.stringify({ version: 1, at: new Date().toISOString(), choices: { analytics: false, marketing: false, external: false } }),
        )
    },
    [status, consent] as const,
  )
}

for (const status of ['adult', 'minor'] as const) {
  test.describe(`${status} visitor`, () => {
    for (const path of [...PAGES, ...PAGES_EN[status]]) {
      test(`${path} has no accessibility violations and no sideways scroll`, async ({ page }, info) => {
        await as(page, status)
        await page.goto(path)
        await expect(page.locator('h1').first()).toBeVisible()
        await page.waitForLoadState('networkidle')
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([])
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
        expect(overflow).toBeLessThanOrEqual(0)
        await expect(page.locator('html')).toHaveAttribute('lang', path.startsWith('/en') ? 'en' : 'th')
        const name = `${status}${path === '/' ? '-home' : path.replace(/[/?=]/g, '-')}-${info.project.name}.png`
        await page.screenshot({ path: `e2e/screenshots/${name}`, fullPage: true })
      })
    }
  })
}

test('a first visit asks for the birth year, then shows the cookie banner', async ({ page }) => {
  await page.goto('/')
  const gate = page.getByRole('dialog', { name: 'สบายดีบ่' })
  await expect(gate).toBeVisible()
  // Escape doesn't dismiss the age check
  await page.keyboard.press('Escape')
  await expect(gate).toBeVisible()
  const year = String(new Date().getFullYear() + 543 - 16)
  await gate.getByLabel('ปีเกิด (พ.ศ.)').selectOption(year)
  await gate.getByRole('button', { name: 'เข้าเว็บ' }).click()
  await expect(gate).toBeHidden()
  await expect(page.getByRole('tab', { name: 'สาโท' })).toHaveCount(0)

  const banner = page.getByRole('region', { name: 'คุกกี้บนเว็บนี้' })
  await expect(banner).toBeVisible()
  await banner.getByRole('button', { name: 'ตั้งค่า' }).click()
  const settings = page.getByRole('dialog', { name: 'ตั้งค่าคุกกี้' })
  await expect(settings.getByRole('switch', { name: 'วิเคราะห์การใช้งาน' })).not.toBeChecked()
  await settings.getByRole('switch', { name: 'เนื้อหาจากภายนอก' }).check({ force: true })
  await settings.getByRole('button', { name: 'บันทึกการตั้งค่า' }).click()
  await expect(banner).toBeHidden()

  // Minors who type a sato address get the notice instead
  await page.goto('/products/sato-khao-kam')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('หน้านี้สำหรับผู้มีอายุ 20 ปีขึ้นไป')
})

test('the map loads only after external content is allowed', async ({ page }) => {
  await as(page, 'adult')
  await page.goto('/contact')
  await expect(page.locator('iframe')).toHaveCount(0)
  await page.getByRole('button', { name: 'ตั้งค่าคุกกี้' }).first().click()
  const settings = page.getByRole('dialog', { name: 'ตั้งค่าคุกกี้' })
  await settings.getByRole('switch', { name: 'เนื้อหาจากภายนอก' }).check({ force: true })
  await settings.getByRole('button', { name: 'บันทึกการตั้งค่า' }).click()
  await expect(page.locator('iframe[title^="แผนที่"]')).toHaveCount(1)
})

test('the pairing picker shows only non-alcoholic drinks to minors', async ({ page }) => {
  await as(page, 'minor')
  await page.goto('/pairing?dish=larb')
  await expect(page.getByRole('heading', { name: 'ลาบหมู', level: 3 })).toBeVisible()
  await expect(page.getByRole('link', { name: 'หมากเม่าโซดา' })).toBeVisible()
  await expect(page.getByText('สาโทข้าวเหนียว กข6')).toHaveCount(0)
})

test('the language switch keeps the visitor on the same page (UC03)', async ({ page }) => {
  await as(page, 'adult')
  await page.goto('/products/mak-mao-soda')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('หมากเม่าโซดา')
  await page.getByRole('group', { name: 'ภาษา' }).getByRole('link', { name: 'EN' }).click()
  await expect(page).toHaveURL(/\/en\/products\/mak-mao-soda$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mak Mao Soda')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await page.getByRole('link', { name: 'Where to buy', exact: true }).first().click()
  await expect(page).toHaveURL(/\/en\/locations$/)
  await page.getByRole('group', { name: 'Language' }).getByRole('link', { name: 'ไทย' }).click()
  await expect(page).toHaveURL(/\/locations$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('สาขาและจุดจำหน่าย')
})

test('a contact form and a partner click reach the back office (UC11, UC09, UC13)', async ({ page, context }) => {
  await as(page, 'adult')
  await page.goto('/contact')
  await page.locator('#con-name').fill('ทดสอบ อีทูอี')
  await page.locator('#con-email').fill('e2e@example.com')
  await page.locator('#con-topic').selectOption('สั่งซื้อสำหรับธุรกิจ')
  await page.locator('#con-message').fill('อยากรับเครื่องดื่มทุ่งหอมไปขาย')
  await page.getByRole('checkbox', { name: /ประกาศความเป็นส่วนตัว/ }).check()
  await page.getByRole('button', { name: 'ส่งข้อความ' }).click()
  await expect(page.getByRole('status')).toContainText('ส่งข้อความแล้ว')

  await page.goto('/partners')
  // the partner's site opens in a new tab; close it and carry on
  const popup = context.waitForEvent('page')
  await page.getByRole('link', { name: /ไปที่เว็บไซต์/ }).nth(2).click()
  await (await popup).close()

  await page.goto('/admin')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.getByLabel('PIN').fill('1111')
  await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click()
  await expect(page.getByRole('table', { name: /ผู้ติดต่อ/ }).getByText('ทดสอบ อีทูอี')).toBeVisible()
  await page.getByRole('link', { name: 'คลิกพาร์ทเนอร์' }).click()
  const row = page.getByRole('table', { name: 'พาร์ทเนอร์' }).getByRole('row', { name: /เสี่ยวดิสทริบิวชั่น/ })
  await expect(row.getByRole('cell').first()).toHaveText('1')
})

test('the back office passes accessibility checks with sample data', async ({ page }) => {
  await page.goto('/admin')
  let results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  expect(results.violations.map((v) => v.id)).toEqual([])
  await page.getByLabel('PIN').fill('1111')
  await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click()
  await page.getByRole('button', { name: 'เติมข้อมูลตัวอย่าง' }).click()
  for (const tab of ['ผู้ติดต่อ', 'คลิกพาร์ทเนอร์', 'สินค้าและเนื้อหา']) {
    await page.getByRole('navigation', { name: 'หลังบ้าน' }).getByRole('link', { name: tab }).click()
    await page.waitForLoadState('networkidle')
    results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([])
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  }
  await page.screenshot({ path: `e2e/screenshots/admin-${test.info().project.name}.png`, fullPage: true })
})

test('phones get a bottom tab bar and a full-screen menu; desktops do not', async ({ page }, info) => {
  await as(page, 'adult')
  await page.goto('/')
  const tabbar = page.getByRole('navigation', { name: 'ทางลัด' })
  if (info.project.name !== 'mobile') {
    await expect(tabbar).toBeHidden()
    return
  }
  await expect(tabbar).toBeVisible()
  await expect(tabbar.getByRole('link', { name: 'หน้าแรก' })).toHaveAttribute('aria-current', 'page')
  await tabbar.getByRole('link', { name: 'หาซื้อ' }).click()
  await expect(page).toHaveURL(/\/locations$/)
  await expect(tabbar.getByRole('link', { name: 'หาซื้อ' })).toHaveAttribute('aria-current', 'page')

  // the menu sheet covers the screen, holds LINE, phone and language, and passes axe while open
  await page.getByRole('button', { name: 'เมนู' }).click()
  const sheet = page.locator('#mobile-nav')
  await expect(sheet).toBeVisible()
  const box = await sheet.boundingBox()
  expect(box!.height).toBeGreaterThan(page.viewportSize()!.height * 0.8)
  await expect(sheet.getByRole('link', { name: /แอด LINE/ })).toBeVisible()
  await expect(sheet.getByRole('link', { name: /โทร/ })).toBeVisible()
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  expect(results.violations.map((v) => v.id)).toEqual([])
  await page.screenshot({ path: 'e2e/screenshots/mobile-menu-open.png' })
  await page.keyboard.press('Escape')
  await expect(sheet).toBeHidden()

  // typing in a form field moves the tab bar out of the keyboard's way
  await page.goto('/contact')
  await page.locator('#con-name').focus()
  await expect(page.locator('html')).toHaveClass(/typing/)
  await page.locator('#con-name').blur()
  await expect(page.locator('html')).not.toHaveClass(/typing/)
})
