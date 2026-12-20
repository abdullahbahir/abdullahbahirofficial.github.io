import { test, expect } from '@playwright/test'

test('projects page search filters results', async ({ page }) => {
  await page.goto('/projects')
  const cardsBefore = await page.locator('h3').count()
  expect(cardsBefore).toBeGreaterThan(0)

  await page.getByRole('searchbox', { name: 'Search projects' }).fill('rahafood')
  await expect(page.getByText('RahaFood – Food Ordering Platform')).toBeVisible()
  await expect(page.getByText('Afghan Bazar – Online Marketplace')).toHaveCount(0)
})

test('projects page category filter narrows results', async ({ page }) => {
  await page.goto('/projects')
  await page.getByRole('combobox', { name: 'Filter by category' }).selectOption('Automation Frameworks')
  await expect(page.getByText('KarateFramework – API Automation Framework')).toBeVisible()
  await expect(page.getByText('Maskan – Property Management Platform')).toHaveCount(0)
})

test('project detail page shows private repository notice', async ({ page }) => {
  await page.goto('/projects')
  await page.getByRole('link', { name: 'Afghan Bazar – Online Marketplace', exact: true }).click()
  await expect(page).toHaveURL(/\/projects\/afghan-bazar$/)
  await expect(page.getByText('Private repository')).toBeVisible()
})
