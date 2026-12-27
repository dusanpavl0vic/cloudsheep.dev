import Link from 'next/link'
import { Arrow } from '@/components/ui/Arrow'
import { Tag } from '@/components/ui/Tag'
import { TechIcon, TechTile } from '@/components/ui/TechIcon'
import type { Project } from '@/content/projects'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { projectPath } from '@/lib/site'
import { styles } from './ProjectCard.styles'

interface ProjectCardProps {
  project: Project
  locale: Locale
}

export const ProjectCard = ({ project, locale }: ProjectCardProps) => {
  const { projects: t, common } = getDictionary(locale)
  const copy = project.copy[locale]
  return (
    <Link href={localeHref(locale, projectPath(project.slug))} className={styles.root}>
      <span className={styles.copy}>
        <span className={styles.head}>
          <Tag>{copy.category}</Tag>
          <span className={styles.meta}>
            {copy.context} · {project.year}
          </span>
        </span>
        <h2 className={styles.title}>{project.name}</h2>
        <span className={styles.text}>{copy.short}</span>
        <span className={styles.foot}>
          <span className={styles.tech}>
            {project.stack.map((id) => (
              <TechTile key={id} id={id} size={15} />
            ))}
          </span>
          <span className={styles.more}>
            {common.caseStudy}
            <Arrow />
          </span>
        </span>
      </span>
      <span className={styles.system} aria-hidden="true">
        <span className={styles.meta}>
          {t.system} · {project.bus}
        </span>
        <span className={styles.nodes}>
          {copy.nodes.map((node) => (
            <span key={node.name} className={styles.node}>
              <span className={styles.nodeIcon}>
                <TechIcon id={node.tech} size={22} />
              </span>
              <span className={styles.nodeName}>{node.name}</span>
            </span>
          ))}
        </span>
      </span>
    </Link>
  )
}
