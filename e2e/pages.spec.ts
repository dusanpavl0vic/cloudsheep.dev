import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { PATHS } from './paths'

const NARROWEST = 320

for (const path of PATHS) {
  test(`${path}: SEO, pristupačnost i raspored`, async ({ page }) => {
    const problems: string[] = []
    page.on('console', (message) => message.type() === 'error' && problems.push(message.text()))
    page.on('pageerror', (error) => problems.push(error.message))
    // Animacije ka kraju: axe inače meri kontrast na poluprovidnom tekstu.
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(path)

    const isSerbian = /^\/sr(\/|$)/.test(path)
    await expect(page.locator('html')).toHaveAttribute('lang', isSerbian ? 'sr-Latn' : 'en')
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
      'href',
      `https://cloudsheep.dev${path === '/' ? '' : path}`,
    )
    await expect(page.locator('link[rel=alternate][hreflang]')).toHaveCount(3)
    expect((await page.title()).length).toBeLessThanOrEqual(65)
    const description = await page.locator('meta[name=description]').getAttribute('content')
    expect(description?.length).toBeGreaterThan(50)
    expect(description?.length).toBeLessThanOrEqual(170)

    const { violations } = await new AxeBuilder({ page }).analyze()
    expect(
      violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html} ${nodes[0]?.failureSummary}`),
    ).toEqual([])

    const overflow = () =>
      page.evaluate(() => {
        const width = document.documentElement.clientWidth
        if (document.documentElement.scrollWidth <= width) return []
        return [...document.querySelectorAll('main *, header *, footer *')]
          .filter((element) => element.getBoundingClientRect().right > width + 1)
          .slice(0, 4)
          .map((element) => element.outerHTML.slice(0, 160))
      })
    expect(await overflow()).toEqual([])
    await page.setViewportSize({ width: NARROWEST, height: 700 })
    expect(await overflow()).toEqual([])
    expect(problems).toEqual([])
  })
}

/** Poluprovidan tekst usred animacije obara kontrast u Lighthouse-u, pa `reveal` sme samo da pomera. */
test('sadržaj je neprovidan i pre nego što se doskroluje do njega', async ({ page }) => {
  await page.goto('/')
  const opacities = await page
    .locator('.reveal')
    .evaluateAll((elements) => elements.map((element) => getComputedStyle(element).opacity))
  expect(opacities.length).toBeGreaterThan(5)
  expect(new Set(opacities)).toEqual(new Set(['1']))
})
