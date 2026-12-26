import Link from 'next/link'
import { ButtonLink } from '@/components/ui/Button'
import { GlyphTile } from '@/components/ui/Glyph'
import { DISCIPLINES } from '@/content/disciplines'
import { FEATURED_PROJECTS } from '@/content/projects'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { pad } from '@/lib/pad'
import { projectPath, ROUTES } from '@/lib/site'
import { styles } from './Header.styles'

export const ServicesPanel = ({ locale }: { locale: Locale }) => {
  const { disciplines, process, nav, common } = getDictionary(locale)
  return (
    <div className={styles.panel}>
      <ul className={styles.panelGrid}>
        {DISCIPLINES.map(({ id, glyph }) => (
          <li key={id}>
            <Link href={localeHref(locale, ROUTES.services)} className={styles.panelLink}>
              <GlyphTile name={glyph} size={20} />
              <span className={styles.panelText}>
                <span className={styles.panelTitle}>{disciplines.items[id].title}</span>
                <span className={styles.panelHint}>{disciplines.items[id].points[0]}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className={styles.panelDark}>
        <p className="text-eyebrow text-sky">{nav.process}</p>
        <ol className={styles.steps}>
          {process.steps.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.stepNumber}>{pad(index + 1)}</span>
              {step.title}
            </li>
          ))}
        </ol>
        <ButtonLink href={localeHref(locale, ROUTES.contact)} variant="dark" size="sm">
          {common.startProject}
        </ButtonLink>
      </div>
    </div>
  )
}

export const WorkPanel = ({ locale }: { locale: Locale }) => {
  const { nav, common } = getDictionary(locale)
  return (
    <div className={styles.panel}>
      <ul className={styles.panelGrid}>
        {FEATURED_PROJECTS.map((project) => (
          <li key={project.slug}>
            <Link href={localeHref(locale, projectPath(project.slug))} className={styles.panelLink}>
              <span className={styles.panelText}>
                <span className={styles.panelMeta}>{project.copy[locale].category}</span>
                <span className={styles.panelTitle}>{project.name}</span>
                <span className={styles.panelHint}>{project.copy[locale].short}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href={localeHref(locale, ROUTES.projects)} className={styles.panelAll}>
        <span className={styles.panelAllTitle}>{nav.workTitle}</span>
        <span className={styles.panelAllLink}>
          {common.allProjects} <span aria-hidden="true">→</span>
        </span>
      </Link>
    </div>
  )
}
