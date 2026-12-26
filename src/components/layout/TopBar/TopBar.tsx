import Link from 'next/link'
import { StatusDot } from '@/components/ui/Tag'
import { localeHref, type Dictionary, type Locale } from '@/i18n'
import { ROUTES } from '@/lib/site'
import { styles } from './TopBar.styles'

interface TopBarProps {
  locale: Locale
  t: Dictionary['topbar']
}

export const TopBar = ({ locale, t }: TopBarProps) => (
  <aside aria-label={t.status} className={styles.root}>
    <div className={styles.inner}>
      <span className={styles.status}>
        <StatusDot tone="dark" />
        {t.status}
      </span>
      <Link href={localeHref(locale, ROUTES.contact)} className={styles.link}>
        {t.cta} <span aria-hidden="true">→</span>
      </Link>
    </div>
  </aside>
)
