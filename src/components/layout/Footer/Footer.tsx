import Link from 'next/link'
import { Glyph } from '@/components/ui/Glyph'
import { Logo } from '@/components/ui/Logo'
import { LanguageSwitch } from '@/components/layout/LanguageSwitch'
import { LocalClock } from '@/components/layout/LocalClock'
import { Wordmark } from '@/components/layout/Wordmark'
import { FEATURED_PROJECTS } from '@/content/projects'
import { CALCULATORS } from '@/features/calculators'
import { getCalculatorCopy } from '@/features/calculators/texts'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { projectPath, ROUTES, SITE, toolPath } from '@/lib/site'
import { styles } from './Footer.styles'

const FOOTER_TOOLS = 4

export const Footer = ({ locale }: { locale: Locale }) => {
  const { footer, nav, common, faq } = getDictionary(locale)
  const to = (path: string) => localeHref(locale, path)

  const columns = [
    {
      title: footer.studio,
      links: [
        { label: nav.services, href: to(ROUTES.services) },
        { label: footer.timeline, href: to(ROUTES.estimator) },
        { label: 'FAQ', href: to(ROUTES.faq) },
        { label: nav.notes, href: to(ROUTES.notes) },
        { label: nav.contact, href: to(ROUTES.contact) },
      ],
    },
    {
      title: footer.work,
      links: [
        ...FEATURED_PROJECTS.map(({ name, slug }) => ({
          label: name,
          href: to(projectPath(slug)),
        })),
        { label: common.allProjects, href: to(ROUTES.projects) },
      ],
    },
    {
      title: footer.tools,
      links: [
        ...CALCULATORS.slice(0, FOOTER_TOOLS).map(({ slug }) => ({
          label: getCalculatorCopy(slug, locale).title,
          href: to(toolPath(slug)),
        })),
        { label: common.allTools, href: to(ROUTES.tools) },
      ],
    },
  ]

  return (
    <footer className={styles.root}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link href={to(ROUTES.home)} className={styles.logo}>
              <Logo tone="dark" />
            </Link>
            <p className={styles.tagline}>{footer.tagline}</p>
            <a href={`mailto:${SITE.email}`} className={styles.email}>
              {SITE.email}
            </a>
            <p className={styles.reply}>{faq.replies}</p>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className={styles.column}>
              <p className="text-eyebrow text-white">{column.title}</p>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className={styles.bottom}>
          <span>© 2026 {SITE.name}</span>
          <LanguageSwitch locale={locale} label={common.language} tone="dark" />
          <div className={styles.social}>
            <a href={SITE.github} className={styles.socialLink}>
              GitHub
            </a>
            <a href={SITE.linkedin} className={styles.socialLink}>
              LinkedIn
            </a>
            <a
              href={`mailto:${SITE.email}`}
              aria-label={footer.email}
              className={styles.socialIcon}
            >
              <Glyph name="mail" size={18} />
            </a>
          </div>
          <LocalClock place={footer.place} />
        </div>
      </div>
      <Wordmark />
    </footer>
  )
}
