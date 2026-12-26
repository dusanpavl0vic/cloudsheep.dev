import { TechIcon } from '@/components/ui/TechIcon'
import type { Project } from '@/content/projects'
import { getDictionary, type Locale } from '@/i18n'
import { pad } from '@/lib/pad'
import { styles } from './SystemDiagram.styles'

interface SystemDiagramProps {
  project: Project
  locale: Locale
}

/** Delovi sistema, redom kojim podaci prolaze kroz njih. */
export const SystemDiagram = ({ project, locale }: SystemDiagramProps) => {
  const { work } = getDictionary(locale)
  const { nodes } = project.copy[locale]
  return (
    <div className={styles.root}>
      <p className={styles.command}>$ {project.command}</p>
      <ol className={styles.nodes}>
        {nodes.map((node, index) => (
          <li key={node.name} className={styles.node}>
            <span className={styles.icon}>
              <TechIcon id={node.tech} size={22} />
            </span>
            <span className={styles.body}>
              <b className={styles.name}>{node.name}</b>
              <span className={styles.text}>{node.text}</span>
            </span>
            <span className={styles.number} aria-hidden="true">
              {pad(index + 1)}
            </span>
            {index < nodes.length - 1 && (
              <span className={styles.wire} aria-hidden="true">
                <span className={styles.packet} style={{ animationDelay: `${index * 0.35}s` }} />
              </span>
            )}
          </li>
        ))}
      </ol>
      <p className={styles.bus}>
        {work.connection} → {project.bus}
      </p>
    </div>
  )
}
