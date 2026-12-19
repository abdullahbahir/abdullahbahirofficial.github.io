import { test, expect } from '@playwright/test'

const pages = [
  { path: '/', heading: 'Abdullah Bahir' },
  { path: '/about', heading: 'About Me' },
  { path: '/experience', heading: 'Professional Experience' },
  { path: '/projects', heading: 'Projects' },
  { path: '/skills', heading: 'Technical Skills' },
  { path: '/education', heading: 'Education & Certifications' },
  { path: '/blog', heading: 'Technical Blog' },
  { path: '/learning', heading: 'Learning & Professional Development' },
  { path: '/contact', heading: 'Resume & Contact' },
]

for (const { path, heading } of pages) {
  test(`loads ${path} without errors`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (err) => errors.push(err.message))

    const response = await page.goto(path)
    expect(response?.ok()).toBeTruthy()
    await expect(page.getByRole('heading', { name: heading, level: 1 }).or(page.getByRole('heading', { name: heading, level: 2 }))).toBeVisible()
    expect(errors).toEqual([])
  })
}

test('navbar links navigate correctly', async ({ page }) => {
  await page.goto('/')
  const menuButton = page.getByRole('button', { name: 'Open menu' })
  if (await menuButton.isVisible()) {
    await menuButton.click()
  }
  await page.getByRole('navigation').getByRole('link', { name: 'About' }).click()
  await expect(page).toHaveURL(/\/about$/)
  await expect(page.getByRole('heading', { name: 'About Me' })).toBeVisible()
})

test('direct navigation to a deep route works (SPA refresh safety)', async ({ page }) => {
  const response = await page.goto('/projects')
  expect(response?.ok()).toBeTruthy()
  await expect(page.getByRole('heading', { name: 'Projects' })).toBeVisible()
})

test('404 page renders for unknown routes', async ({ page }) => {
  await page.goto('/this-route-does-not-exist')
  await expect(page.getByText('404')).toBeVisible()
  await page.getByRole('link', { name: 'Back to Home' }).click()
  await expect(page).toHaveURL('/')
})
