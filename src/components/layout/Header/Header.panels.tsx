import Link from 'next/link'
import { Arrow } from '@/components/ui/Arrow'
import { FEATURED_PROJECTS } from '@/content/projects'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { projectPath, ROUTES } from '@/lib/site'
import { styles } from './Header.styles'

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
          {common.allProjects}
          <Arrow />
        </span>
      </Link>
    </div>
  )
}
