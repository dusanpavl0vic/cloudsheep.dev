// Lokalni server za `out/`. Čita iste `_redirects` i `_headers` kao Cloudflare Pages.
import { createReadStream } from 'node:fs'
import { readFile, stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createGzip } from 'node:zlib'

const ROOT = resolve(import.meta.dirname, '../out')
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
}
const COMPRESSED = new Set([
  '.html',
  '.js',
  '.css',
  '.txt',
  '.xml',
  '.json',
  '.webmanifest',
  '.svg',
])
const readRules = (name) => readFile(join(ROOT, name), 'utf8')
/** `/stara /nova 301` → { '/stara': '/nova' } */
const REDIRECTS = Object.fromEntries(
  (await readRules('_redirects'))
    .trim()
    .split('\n')
    .map((line) => line.split(/\s+/)),
)
/** Samo prvi blok (`/*`): zaglavlja koja važe za sve stranice. */
const HEADERS = Object.fromEntries(
  (await readRules('_headers'))
    .split('\n\n')[0]
    .split('\n')
    .slice(1)
    .map((line) => line.trim().split(/:\s(.*)/s)),
)

const isFile = async (path) => (await stat(path).catch(() => null))?.isFile() ?? false

const findFile = async (pathname) => {
  const path = join(ROOT, normalize(pathname))
  if (!path.startsWith(ROOT)) return null
  const candidates = pathname === '/' ? [join(ROOT, 'index.html')] : [path, `${path}.html`]
  for (const candidate of candidates) if (await isFile(candidate)) return candidate
  return null
}

const handle = async (request, response) => {
  const url = new URL(request.url, 'http://localhost')
  let pathname
  try {
    pathname = decodeURIComponent(url.pathname)
  } catch {
    return response.writeHead(400).end()
  }
  const target =
    REDIRECTS[pathname] ??
    (/^\/[^/].*\/$/.test(pathname) ? pathname.slice(0, -1) + url.search : null)
  if (target) return response.writeHead(301, { location: target }).end()

  const file = await findFile(pathname)
  const path = file ?? join(ROOT, '404.html')
  const extension = extname(path)
  const gzip =
    COMPRESSED.has(extension) && /\bgzip\b/.test(request.headers['accept-encoding'] ?? '')
  response.writeHead(file ? 200 : 404, {
    'content-type': TYPES[extension] ?? 'application/octet-stream',
    'cache-control': pathname.startsWith('/_next/static/')
      ? 'public, max-age=31536000, immutable'
      : 'no-cache',
    ...HEADERS,
    ...(gzip && { 'content-encoding': 'gzip', vary: 'accept-encoding' }),
  })
  const body = createReadStream(path)
  ;(gzip ? body.pipe(createGzip({ level: 9 })) : body).pipe(response)
}

export const startServer = (port) =>
  new Promise((done, fail) => {
    const server = createServer((request, response) => void handle(request, response))
    server.once('error', fail)
    server.listen(port, () => done(server))
  })

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 3000)
  await startServer(port)
  console.log(`http://localhost:${port}`)
}
