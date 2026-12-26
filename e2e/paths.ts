import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const sitemap = readFileSync(join(import.meta.dirname, '../out/sitemap.xml'), 'utf8')

/** Sve stranice iz sitemapa, kao putanje. Nova stranica se testira sama. */
export const PATHS = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  ([, url]) => new URL(url!).pathname,
)
