import { expect, test } from '@playwright/test'
import { signedIn } from './auth-helpers'

const widths = [1440, 768, 375, 320]

for (const route of ['/login', '/register']) {
  test(`${route} fits all audited viewport widths`, async ({ page }) => {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(route)
      await expect(page.locator('main')).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${route} at ${width}px`).toBeLessThanOrEqual(width)
    }
  })
}

test('publishing cards use design-system padding without viewport overflow', async ({ page }) => {
  await signedIn(page)
  await page.route('**/api/assistants/example/publication', route => route.fulfill({ json: {
    published: true, public_id: 'public-demo-id', version: 1, published_at: '2026-10-01T00:00:00Z',
    draft_fingerprint: 'synthetic', has_changes: false, readiness: 'fallback_only',
  } }))
  await page.route('**/api/assistants/example/embed', route => route.fulfill({ json: {
    public_id: 'public-demo-id', snippet: '<script>synthetic</script>',
  } }))

  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/assistants/example/publish')
    await expect(page.getByRole('heading', { name: 'Readiness' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Website embed' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Related pages' })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `publish at ${width}px`).toBeLessThanOrEqual(width)
    const expectedPadding = width <= 480 ? '16px' : '24px'
    for (const heading of ['Readiness', 'Website embed', 'Related pages']) {
      const card = page.getByRole('heading', { name: heading }).locator('..')
      await expect(card).toHaveCSS('padding-top', expectedPadding)
      await expect(card).toHaveCSS('padding-left', expectedPadding)
    }
  }
})
