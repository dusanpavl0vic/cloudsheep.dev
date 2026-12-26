import type { ReactNode } from 'react'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { TopBar } from '@/components/layout/TopBar'
import { getDictionary, HTML_LANG, type Locale } from '@/i18n'
import { fontVariables } from '@/app/fonts'
import { styles } from './SiteShell.styles'

interface SiteShellProps {
  locale: Locale
  children: ReactNode
}

/** Ceo HTML dokument. Koriste ga oba root layouta (en, sr) i stranica 404. */
export const SiteShell = ({ locale, children }: SiteShellProps) => {
  const t = getDictionary(locale)
  return (
    <html lang={HTML_LANG[locale]} className={fontVariables} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className={styles.skip}>
          {t.common.skip}
        </a>
        <TopBar locale={locale} t={t.topbar} />
        <Header locale={locale} />
        <main id="main" tabIndex={-1} className={styles.main}>
          {children}
        </main>
        <Footer locale={locale} />
      </body>
    </html>
  )
}
