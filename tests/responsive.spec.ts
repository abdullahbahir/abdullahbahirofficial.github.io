import { test, expect } from '@playwright/test'

test.describe('responsive layout', () => {
  test('mobile viewport shows hamburger menu and opens it', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/')

    const menuButton = page.getByRole('button', { name: 'Open menu' })
    await expect(menuButton).toBeVisible()

    await menuButton.click()
    await expect(page.getByRole('link', { name: 'Projects' }).first()).toBeVisible()
  })

  test('desktop viewport shows full nav without hamburger', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')

    await expect(page.getByRole('button', { name: 'Open menu' })).toHaveCount(0)
    await expect(page.getByRole('navigation').getByRole('link', { name: 'Projects' })).toBeVisible()
  })
})
