import { test, expect } from '@playwright/test'

test('projects page search filters results', async ({ page }) => {
  await page.goto('/projects')
  const cardsBefore = await page.locator('h3').count()
  expect(cardsBefore).toBeGreaterThan(0)

  await page.getByRole('searchbox', { name: 'Search projects' }).fill('react dashboard')
  await expect(page.getByText('React Dashboard Application')).toBeVisible()
  await expect(page.getByText('Spring Boot REST Service')).toHaveCount(0)
})

test('projects page category filter narrows results', async ({ page }) => {
  await page.goto('/projects')
  await page.getByRole('combobox', { name: 'Filter by category' }).selectOption('DevOps Projects')
  await expect(page.getByText('CI/CD Pipeline Setup')).toBeVisible()
  await expect(page.getByText('Java Console Application')).toHaveCount(0)
})

test('project detail page shows source link', async ({ page }) => {
  await page.goto('/projects')
  await page.getByRole('link', { name: 'React Dashboard Application', exact: true }).click()
  await expect(page).toHaveURL(/\/projects\/react-dashboard$/)
  await expect(page.getByRole('link', { name: /View Source on GitHub/i })).toBeVisible()
})
