import { expect, test } from '@playwright/test'
import { PATHS } from './paths'

test('svi unutrašnji linkovi i sidra postoje', async ({ request }) => {
  const pages = new Map<string, string>()
  await Promise.all(
    PATHS.map(async (path) => pages.set(path, await (await request.get(path)).text())),
  )
  const broken: string[] = []
  for (const [path, html] of pages)
    for (const [, href] of html.matchAll(/<a[^>]*\shref="(\/[^"]*|#[^"]*)"/g)) {
      const { pathname, hash } = new URL(href!, `http://x${path}`)
      const target = pages.get(pathname)
      if (!target || (hash && !target.includes(`id="${hash.slice(1)}"`)))
        broken.push(`${path} → ${href}`)
    }
  expect([...new Set(broken)]).toEqual([])
})

test('nepostojeća stranica vraća 404', async ({ page }) => {
  const response = await page.goto('/nema-me')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('link', { name: 'Back home' })).toBeVisible()
})

test('stare adrese se preusmeravaju', async ({ request }) => {
  const uses = await request.get('/uses', { maxRedirects: 0 })
  expect(uses.status()).toBe(301)
  expect(uses.headers().location).toBe('/#stack')
  expect((await request.get('/projects/', { maxRedirects: 0 })).headers().location).toBe(
    '/projects',
  )
})

test('sajt ne postavlja kolačiće i ne zove tuđe servere', async ({ page, context, baseURL }) => {
  const external: string[] = []
  page.on('request', (request) => {
    if (!request.url().startsWith(baseURL!) && !request.url().startsWith('data:'))
      external.push(request.url())
  })
  await page.goto('/', { waitUntil: 'networkidle' })
  expect(await context.cookies()).toEqual([])
  expect(external).toEqual([])
})
