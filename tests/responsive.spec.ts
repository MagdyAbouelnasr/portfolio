import { expect, test } from '@playwright/test'

const REQUIRED_VIEWPORTS = [
  { name: '320x568', width: 320, height: 568 },
  { name: '360x800', width: 360, height: 800 },
  { name: '375x812', width: 375, height: 812 },
  { name: '390x844', width: 390, height: 844 },
  { name: '414x896', width: 414, height: 896 },
  { name: '430x932', width: 430, height: 932 },
  { name: '667x375-landscape', width: 667, height: 375 },
  { name: '844x390-landscape', width: 844, height: 390 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '1024x768', width: 1024, height: 768 },
  { name: '1280x800', width: 1280, height: 800 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1920x1080', width: 1920, height: 1080 },
] as const

for (const vp of REQUIRED_VIEWPORTS) {
  test(`home responsive & touch accessibility at ${vp.name}`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)

    const audit = await page.evaluate(() => {
      const overflowPx = document.documentElement.scrollWidth - window.innerWidth
      const header = document.querySelector<HTMLElement>('[data-site-header]')
      const headerHeightPx = header ? Math.round(header.getBoundingClientRect().height) : 0
      const viewportMeta =
        document.querySelector('meta[name="viewport"]')?.getAttribute('content') ?? ''

      const interactive = Array.from(
        document.querySelectorAll<HTMLElement>('a, button, input, select, textarea, [role="button"]'),
      ).filter((el) => {
        const style = getComputedStyle(el)
        const rect = el.getBoundingClientRect()
        return (
          style.display !== 'none' &&
          style.visibility !== 'hidden' &&
          rect.width > 0 &&
          rect.height > 0 &&
          !el.classList.contains('sr-only')
        )
      })

      const below44 = interactive
        .filter((el) => {
          const rect = el.getBoundingClientRect()
          return rect.width < 43.5 || rect.height < 43.5
        })
        .map((el) => ({
          label: (el.getAttribute('aria-label') || el.textContent || el.tagName).trim().slice(0, 40),
          w: Math.round(el.getBoundingClientRect().width),
          h: Math.round(el.getBoundingClientRect().height),
        }))

      const brokenImages = Array.from(document.querySelectorAll('img')).filter(
        (img) => !img.complete || img.naturalWidth === 0 || !img.getAttribute('alt')?.trim(),
      ).length

      const headerNavWrapping = Array.from(
        document.querySelectorAll<HTMLElement>('[data-site-header] nav a'),
      ).some((a) => a.getBoundingClientRect().height > 48)

      return {
        overflowPx,
        headerHeightPx,
        hasViewportFitCover: viewportMeta.includes('viewport-fit=cover'),
        below44,
        brokenImages,
        headerNavWrapping,
      }
    })

    expect(audit.overflowPx, 'No horizontal overflow').toBeLessThanOrEqual(0)
    expect(audit.hasViewportFitCover, 'viewport-fit=cover present').toBe(true)
    expect(audit.headerHeightPx, 'Single-row compact sticky header').toBeLessThanOrEqual(72)
    expect(audit.headerNavWrapping, 'Header nav items stay on a single line').toBe(false)
    expect(audit.below44, 'All visible controls meet 44x44px touch target minimum').toEqual([])
    expect(audit.brokenImages, 'All images load with alt text').toBe(0)
  })
}

test('case study routes stay overflow-free and single-row header on 320px and 768px', async ({ page }) => {
  for (const width of [320, 375, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/projects/angular-modernization', { waitUntil: 'networkidle' })

    const metrics = await page.evaluate(() => {
      const overflowPx = document.documentElement.scrollWidth - window.innerWidth
      const header = document.querySelector<HTMLElement>('[data-site-header]')
      const headerHeightPx = header ? Math.round(header.getBoundingClientRect().height) : 0
      const backBtn = document.querySelector<HTMLElement>('[data-site-header] a[href="/#work"]')
      const backBtnHeight = backBtn ? Math.round(backBtn.getBoundingClientRect().height) : 0
      return { overflowPx, headerHeightPx, backBtnHeight }
    })

    expect(metrics.overflowPx).toBeLessThanOrEqual(0)
    expect(metrics.headerHeightPx).toBeLessThanOrEqual(72)
    expect(metrics.backBtnHeight).toBeLessThanOrEqual(48)
  }
})

test('mobile navigation drawer opens, closes on Escape, and restores focus', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/', { waitUntil: 'networkidle' })

  const trigger = page.getByRole('button', { name: 'Open navigation menu' })
  await expect(trigger).toBeVisible()
  await trigger.click()

  const dialog = page.getByRole('dialog', { name: 'Mobile navigation' })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('link', { name: 'Work' })).toBeVisible()
  await expect(dialog.getByRole('link', { name: 'Contact' })).toBeVisible()

  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test('off-the-clock route stays overflow-free, accessible, and 44px-compliant across viewports', async ({ page }) => {
  for (const vp of [
    { width: 320, height: 568 },
    { width: 375, height: 812 },
    { width: 768, height: 1024 },
    { width: 1280, height: 800 },
  ]) {
    await page.setViewportSize(vp)
    await page.goto('/off-the-clock', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)

    const audit = await page.evaluate(() => {
      const overflowPx = document.documentElement.scrollWidth - window.innerWidth
      const header = document.querySelector<HTMLElement>('[data-site-header]')
      const headerHeightPx = header ? Math.round(header.getBoundingClientRect().height) : 0
      const brokenImages = Array.from(document.querySelectorAll('img')).filter(
        (img) => !img.complete || img.naturalWidth === 0 || !img.getAttribute('alt')?.trim(),
      ).length
      const below44 = Array.from(
        document.querySelectorAll<HTMLElement>('a, button'),
      )
        .filter((el) => {
          const s = getComputedStyle(el)
          const r = el.getBoundingClientRect()
          return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0 && !el.classList.contains('sr-only')
        })
        .filter((el) => {
          const r = el.getBoundingClientRect()
          return r.width < 43.5 || r.height < 43.5
        }).length
      return { overflowPx, headerHeightPx, brokenImages, below44 }
    })

    expect(audit.overflowPx).toBeLessThanOrEqual(0)
    expect(audit.headerHeightPx).toBeLessThanOrEqual(72)
    expect(audit.brokenImages).toBe(0)
    expect(audit.below44).toBe(0)
  }

  await expect(page.getByRole('link', { name: /Leave a recommendation/i }).first()).toHaveAttribute(
    'href',
    /linkedin\.com\/in\/mohamed-abouelnasr\/details\/recommendations/,
  )
})

test('typewriter hero name respects prefers-reduced-motion and preserves accessible heading', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/', { waitUntil: 'networkidle' })

  const heading = page.getByRole('heading', { level: 1, name: 'Mohamed Abouelnasr' })
  await expect(heading).toBeVisible()
  await expect(heading).toContainText('Mohamed Abouelnasr')
})

test('smart Mobbin utilities work end-to-end (Cmd+K, Recruiter Brief, Work Lens, Modernization Proof)', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/', { waitUntil: 'networkidle' })

  // 1. Command Palette opens via keyboard shortcut & filters
  await page.keyboard.press('ControlOrMeta+k')
  const palette = page.getByRole('dialog', { name: 'Command menu' })
  await expect(palette).toBeVisible()
  await palette.getByRole('searchbox').fill('Tagdeer')
  await expect(palette.getByRole('option', { name: /Tagdeer Employee Benefits/i })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(palette).toBeHidden()

  // 2. Recruiter Brief drawer opens & closes on Escape
  await page.getByRole('button', { name: /10s recruiter brief/i }).click()
  const brief = page.getByRole('dialog', { name: 'Recruiter 10-second brief' })
  await expect(brief).toBeVisible()
  await expect(brief.getByText('Recruiter 10-Second Brief')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(brief).toBeHidden()

  // 3. Modernization Proof Widget switches portals
  const usersTab = page.getByRole('tab', { name: 'Users Portal' })
  await usersTab.click()
  await expect(page.getByText('-79% initial bundle')).toBeVisible()

  // 4. Work segmented filter updates visible count
  await page.getByRole('tab', { name: /Open source/i }).click()
  await expect(page.getByText('Showing 1 of 4 case studies')).toBeVisible()

  // 5. Interactive desk zooms into Monitor & cycles screen tabs + mood toggle works
  await page.getByRole('button', { name: /Zoom into Primary Monitor/i }).click()
  await expect(page.getByText('bundle-report.txt')).toBeVisible()
  await page.getByRole('button', { name: /Next tab/i }).click()
  await expect(page.getByText('zoneless-migration.log')).toBeVisible()
  await page.getByRole('button', { name: /Zoom out to full desk/i }).click()

  await page.getByRole('button', { name: /Switch to After Hours evening mood/i }).click()
  await expect(page.locator('html')).toHaveAttribute('data-mood', 'after-hours')
})
