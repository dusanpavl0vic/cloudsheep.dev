import Link from 'next/link'
import { ButtonLink } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { LanguageSwitch } from '@/components/layout/LanguageSwitch'
import { MainNav, type NavItem } from '@/components/layout/MainNav'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { ROUTES } from '@/lib/site'
import { ServicesPanel, WorkPanel } from './Header.panels'
import { styles } from './Header.styles'

export const Header = ({ locale }: { locale: Locale }) => {
  const { nav, common } = getDictionary(locale)
  const to = (path: string) => localeHref(locale, path)

  const items: NavItem[] = [
    { id: 'studio', label: nav.studio, href: to(ROUTES.studio) },
    {
      id: 'services',
      label: nav.services,
      href: to(ROUTES.services),
      panel: <ServicesPanel locale={locale} />,
    },
    {
      id: 'work',
      label: nav.work,
      href: to(ROUTES.projects),
      panel: <WorkPanel locale={locale} />,
    },
    { id: 'tools', label: nav.tools, href: to(ROUTES.tools) },
    { id: 'notes', label: nav.notes, href: to(ROUTES.notes) },
    { id: 'contact', label: nav.contact, href: to(ROUTES.contact) },
  ]
  const home = (
    <Link href={to(ROUTES.home)} className={styles.logo}>
      <Logo />
    </Link>
  )

  return (
    <header className={styles.root}>
      <div className={styles.progress} aria-hidden="true" />
      <div className={styles.inner}>
        {home}
        <MainNav label={nav.label} items={items} />
        <div className={styles.actions}>
          <div className={styles.language}>
            <LanguageSwitch locale={locale} label={common.language} />
          </div>
          <div className={styles.cta}>
            <ButtonLink href={to(ROUTES.contact)} size="sm">
              {common.startProject}
            </ButtonLink>
          </div>
          <MobileMenu
            items={items.map(({ label, href }) => ({ label, href }))}
            openLabel={nav.openMenu}
            closeLabel={nav.closeMenu}
            logo={<Logo />}
            footer={
              <>
                <LanguageSwitch locale={locale} label={common.language} />
                <ButtonLink href={to(ROUTES.contact)} className={styles.menuCta}>
                  {common.startProject}
                </ButtonLink>
              </>
            }
          />
        </div>
      </div>
    </header>
  )
}
