import { test, expect } from '@playwright/test'

test('resume download link resolves successfully', async ({ page, request }) => {
  await page.goto('/')
  const resumeLink = page.getByRole('link', { name: /Download Resume/i })
  const href = await resumeLink.getAttribute('href')
  expect(href).toBeTruthy()
  const response = await request.get(href!)
  expect(response.ok()).toBeTruthy()
})

test('no internal navigation links are broken across main pages', async ({ page, baseURL }) => {
  const visited = new Set<string>()
  const toVisit = ['/']
  const broken: string[] = []

  while (toVisit.length > 0) {
    const path = toVisit.shift()!
    if (visited.has(path)) continue
    visited.add(path)

    const response = await page.goto(path)
    if (!response || !response.ok()) {
      broken.push(`${path} -> ${response?.status()}`)
      continue
    }

    const hrefs = await page.locator('a[href]').evaluateAll((els) => els.map((el) => el.getAttribute('href')))
    for (const href of hrefs) {
      if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#')) continue
      const normalized = href.split('#')[0].split('?')[0]
      if (normalized.startsWith('/') && !normalized.endsWith('.pdf') && !visited.has(normalized) && !toVisit.includes(normalized)) {
        toVisit.push(normalized)
      }
    }
    if (visited.size > 30) break
  }

  expect(broken, `Broken links found (base: ${baseURL}): ${broken.join(', ')}`).toEqual([])
})
