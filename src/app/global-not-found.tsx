import type { Metadata } from 'next'
import { SiteShell } from '@/components/layout/SiteShell'
import { getDictionary } from '@/i18n'
import { SITE } from '@/lib/site'
import { NotFoundView } from '@/views/NotFoundView'
import './globals.css'

const { title, description } = getDictionary('en').meta.notFound

export const metadata: Metadata = {
  title: `${title} · ${SITE.name}`,
  description,
  robots: { index: false },
  icons: { icon: '/favicon.svg' },
}
export { viewport } from '@/lib/metadata'

const GlobalNotFound = () => (
  <SiteShell locale="en">
    <NotFoundView />
  </SiteShell>
)

export default GlobalNotFound
