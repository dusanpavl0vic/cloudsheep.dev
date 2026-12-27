import { expect, test } from '@playwright/test'

// Kontakt forma se ovde namerno ne šalje: `mailto:` otvara pravu aplikaciju za mejl na računaru.

test('kalkulator računa odmah i prijavljuje pogrešan unos', async ({ page }) => {
  await page.goto('/tools/led-resistor')
  const inputs = page.locator('form input')
  const before = await page.locator('[data-result]').first().textContent()
  await inputs.first().fill('24')
  await expect(page.locator('[data-result]').first()).not.toHaveText(before!)
  await inputs.first().fill('')
  await expect(page.locator('[data-result]')).toHaveCount(0)
  await page.getByRole('button', { name: 'Reset' }).click()
  await expect(page.locator('[data-result]').first()).toHaveText(before!)
})

test('srpski kalkulator koristi zarez', async ({ page }) => {
  await page.goto('/sr/tools/voltage-divider')
  await expect(page.locator('dl')).toContainText(/\d,\d/)
})

test('filter projekata', async ({ page }) => {
  await page.goto('/projects')
  const cards = page.locator('main li:visible > a')
  const all = await cards.count()
  await page.getByRole('button', { name: /^Linux/ }).click()
  expect(await cards.count()).toBeLessThan(all)
  await expect(cards.first()).toBeVisible()
})

test('jezik se menja na istoj stranici', async ({ page, isMobile }) => {
  await page.goto('/projects/helix')
  if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click()
  await page.locator('a[hreflang="sr-Latn"]:visible, a[lang="sr-Latn"]:visible').first().click()
  await expect(page).toHaveURL('/sr/projects/helix')
})

test('mobilni meni se zatvara na Escape i posle izbora', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'samo telefon')
  await page.goto('/')
  const menu = page.locator('#mobile-menu')
  await page.getByRole('button', { name: 'Open menu' }).click()
  await expect(menu).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(menu).toBeHidden()
  await page.getByRole('button', { name: 'Open menu' }).click()
  await menu.getByRole('link', { name: 'Notes' }).click()
  await expect(page).toHaveURL('/notes')
  await expect(menu).toBeHidden()
})
