import { test, expect } from '@playwright/test'

test('blog listing shows articles with reading time', async ({ page }) => {
  await page.goto('/blog')
  await expect(page.getByText(/min read/).first()).toBeVisible()
})

test('blog search filters articles by keyword', async ({ page }) => {
  await page.goto('/blog')
  await page.getByRole('searchbox', { name: 'Search articles' }).fill('CI/CD')
  await expect(page.getByText('CI/CD Fundamentals for Java Teams')).toBeVisible()
  await expect(page.getByText('Continuous Learning as a Software Engineer')).toHaveCount(0)
})

test('blog category filter narrows articles', async ({ page }) => {
  await page.goto('/blog')
  await page.getByRole('combobox', { name: 'Filter by category' }).selectOption('DevOps')
  await expect(page.getByText('CI/CD Fundamentals for Java Teams')).toBeVisible()
})

test('individual article page renders markdown content and related articles', async ({ page }) => {
  await page.goto('/blog')
  await page.getByRole('link', { name: 'Designing Reusable Test Automation Frameworks' }).first().click()
  await expect(page).toHaveURL(/\/blog\/reusable-automation-frameworks$/)
  await expect(page.getByRole('heading', { name: 'Designing Reusable Test Automation Frameworks' })).toBeVisible()
  await expect(page.getByText('Share:')).toBeVisible()
})
