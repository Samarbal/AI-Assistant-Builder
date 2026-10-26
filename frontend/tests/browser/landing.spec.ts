import { expect, test } from '@playwright/test'

for (const width of [1440, 768, 375, 320]) {
  test(`landing page fits ${width}px and keeps primary content visible`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1, name: /Your customers have questions/ })).toBeVisible()
    await expect(page.getByRole('banner').locator('a[href="/register"]:visible').first()).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Good questions. Clear answers.' })).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    const main = await page.locator('main').boundingBox()
    expect(main?.width).toBeLessThanOrEqual(width)
    await page.screenshot({ path: `test-results/landing-${width}.png`, fullPage: true })
  })
}

test('landing navigation anchors and authentication links work', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('navigation', { name: 'Explore' }).getByRole('link', { name: 'How it works' }).click()
  await expect(page).toHaveURL(/#how-it-works$/)
  await expect(page.getByRole('heading', { name: /A clear path to your first hello/ })).toBeVisible()
  await page.goto('/')
  await page.getByRole('banner').getByRole('link', { name: 'Login', exact: true }).click()
  await expect(page).toHaveURL(/\/login$/)
  await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible()
  await page.goto('/')
  await page.getByRole('banner').locator('a[href="/register"]:visible').first().click()
  await expect(page).toHaveURL(/\/register$/)
  await expect(page.getByRole('heading', { name: 'Create your workspace' })).toBeVisible()
})
