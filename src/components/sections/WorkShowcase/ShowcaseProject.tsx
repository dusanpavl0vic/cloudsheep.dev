import { ButtonLink } from '@/components/ui/Button'
import { SystemDiagram } from '@/components/projects/SystemDiagram'
import type { Project } from '@/content/projects'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { projectPath } from '@/lib/site'
import { styles } from './WorkShowcase.styles'

interface ShowcaseProjectProps {
  project: Project
  locale: Locale
}

export const ShowcaseProject = ({ project, locale }: ShowcaseProjectProps) => {
  const { common, work } = getDictionary(locale)
  const copy = project.copy[locale]
  return (
    <article className={styles.project}>
      <div className={styles.copy}>
        <p className={styles.meta}>
          {copy.context} · {project.year}
        </p>
        <h3 className={styles.title}>{project.name}</h3>
        <p className={styles.text}>{copy.body[1] ?? copy.short}</p>
        <p className={styles.result}>
          <span className={styles.resultLabel}>{work.result}</span>
          <b className="font-semibold text-white">{copy.result}</b>
        </p>
        <div className={styles.actions}>
          <ButtonLink href={localeHref(locale, projectPath(project.slug))} variant="dark">
            {common.caseStudy}
          </ButtonLink>
          <ButtonLink href={project.repo} variant="ghost">
            {common.source}
          </ButtonLink>
        </div>
      </div>
      <SystemDiagram project={project} locale={locale} />
    </article>
  )
}
