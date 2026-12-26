// Lighthouse nad `out/`. Upotreba: pnpm lh [putanja …]. Jedna po jedna, da merenja ne smetaju jedno drugom.
import { mkdir, writeFile } from 'node:fs/promises'
import { chromium } from '@playwright/test'
import lighthouse, { desktopConfig } from 'lighthouse'
import { startServer } from './serve.mjs'

/** Lokalno instalirani Chrome (uvek sa praznim profilom), u CI-ju Playwright-ov Chromium. */
const channel = process.env.CI ? undefined : 'chrome'

const PORT = 4310
const DEBUG_PORT = 9333
const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo']
const DEFAULT_PATHS = [
  '/',
  '/sr',
  '/projects',
  '/projects/f1-race-iot',
  '/tools/voltage-divider',
  '/sr/contact',
]
const paths = process.argv.length > 2 ? process.argv.slice(2) : DEFAULT_PATHS
const runs = paths.flatMap((path, index) => [
  { path, form: 'mobile' },
  // Desktop je brži profil, pa je dovoljna provera glavnih stranica.
  ...(index < 2 ? [{ path, form: 'desktop' }] : []),
])

const server = await startServer(PORT)
const browser = await chromium.launch({ channel, args: [`--remote-debugging-port=${DEBUG_PORT}`] })
await mkdir('.lighthouseci', { recursive: true })
let failed = false

for (const { path, form } of runs) {
  const result = await lighthouse(
    `http://localhost:${PORT}${path}`,
    { port: DEBUG_PORT, onlyCategories: CATEGORIES, output: 'json', logLevel: 'error' },
    form === 'desktop' ? desktopConfig : undefined,
  )
  const { categories, audits } = result.lhr
  const scores = CATEGORIES.map((id) => Math.round((categories[id].score ?? 0) * 100))
  failed ||= scores.some((score) => score < 95)
  const metrics = [
    'first-contentful-paint',
    'largest-contentful-paint',
    'total-blocking-time',
    'cumulative-layout-shift',
  ]
    .map((id) => audits[id].displayValue)
    .join(' · ')
  console.log(`${form.padEnd(8)}${path.padEnd(28)}${scores.join(' / ')}   ${metrics}`)
  for (const id of CATEGORIES.slice(1))
    for (const ref of categories[id].auditRefs)
      if (ref.weight > 0 && audits[ref.id].score !== null && audits[ref.id].score < 1)
        console.log(`        ↳ ${id}: ${audits[ref.id].title}`)
  const name = `${form}${path.replaceAll('/', '_')}.json`
  await writeFile(`.lighthouseci/${name}`, JSON.stringify(result.lhr))
}

await browser.close()
server.close()
if (failed) {
  console.error('Neka ocena je ispod 95.')
  process.exitCode = 1
}
