import type { ReactNode } from 'react'
import { SiteShell } from '@/components/layout/SiteShell'
import '@/app/globals.css'

export { viewport } from '@/lib/metadata'

const Layout = ({ children }: { children: ReactNode }) => (
  <SiteShell locale="sr">{children}</SiteShell>
)

export default Layout
