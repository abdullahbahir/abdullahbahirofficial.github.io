import { test, expect } from '@playwright/test'

test('theme toggle switches between light and dark and persists', async ({ page }) => {
  await page.goto('/')
  const html = page.locator('html')

  const isDark = () => html.evaluate((el) => el.classList.contains('dark'))

  const initiallyDark = await isDark()

  await page.getByRole('button', { name: /switch to (dark|light) theme/i }).click()
  await expect.poll(isDark).toBe(!initiallyDark)

  await page.reload()
  await expect.poll(isDark).toBe(!initiallyDark)
})
