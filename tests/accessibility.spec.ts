import { test, expect } from '@playwright/test'

test('skip-to-content link is keyboard accessible', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  const skipLink = page.getByRole('link', { name: 'Skip to main content' })
  await expect(skipLink).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#main-content$/)
})

test('all images have alt text', async ({ page }) => {
  await page.goto('/projects')
  const images = page.locator('img')
  const count = await images.count()
  expect(count).toBeGreaterThan(0)
  for (let i = 0; i < count; i++) {
    const alt = await images.nth(i).getAttribute('alt')
    expect(alt && alt.length > 0).toBeTruthy()
  }
})

test('theme toggle button has an accessible name', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: /switch to (dark|light) theme/i })).toBeVisible()
})
