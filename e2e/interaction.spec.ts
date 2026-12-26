import { expect, test } from '@playwright/test'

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

test('kontakt forma vodi kroz tri koraka', async ({ page }) => {
  await page.goto('/contact')
  const next = page.getByRole('button', { name: 'Continue' })
  await next.click()
  await expect(page.locator('form [role=alert]')).toHaveText(/Pick what you need/)
  await page.getByRole('button', { name: /Linux or systems/ }).click()
  await next.click()
  await page.getByRole('button', { name: 'Just an idea' }).click()
  await page.getByRole('button', { name: 'Flexible' }).click()
  await next.click()
  await page.getByLabel('Your name').fill('Ana Test')
  await page.getByLabel('Tell me about the project').fill('Kernel module')
  await page.getByRole('button', { name: 'Prepare the email' }).click()
  await expect(page.getByRole('heading', { name: /ready, Ana/ })).toBeVisible()
  await expect(page.locator('pre')).toContainText('Kernel module')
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
