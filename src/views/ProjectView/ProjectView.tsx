import Link from 'next/link'
import { SystemDiagram } from '@/components/projects/SystemDiagram'
import { Arrow } from '@/components/ui/Arrow'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { ButtonLink } from '@/components/ui/Button'
import { JsonLd } from '@/components/ui/JsonLd'
import { Heading, Section } from '@/components/ui/Section'
import { TechTile } from '@/components/ui/TechIcon'
import { PROJECTS, type Project } from '@/content/projects'
import { TECH } from '@/content/tech'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { projectJsonLd } from '@/lib/jsonLd'
import { projectPath, ROUTES } from '@/lib/site'
import { styles } from './ProjectView.styles'

export const ProjectView = ({ project, locale }: { project: Project; locale: Locale }) => {
  const { projects: t, common } = getDictionary(locale)
  const copy = project.copy[locale]
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length] ?? project
  const facts = [
    [t.role, copy.role],
    [t.type, copy.context],
    [t.year, project.year],
    [t.result, copy.result],
  ] as const

  return (
    <>
      <JsonLd data={projectJsonLd(project, locale)} />
      <section className="pt-page">
        <div className="page-container">
          <Breadcrumbs
            locale={locale}
            parent={{ name: t.back, path: ROUTES.projects }}
            current={{ name: project.name, path: projectPath(project.slug) }}
          />
          <p className={styles.category}>{copy.category}</p>
          <h1 className="text-h1">{project.name}</h1>
          <p className={styles.lead}>{copy.short}</p>
          <ButtonLink href={project.repo} className="mt-7">
            {common.source}
          </ButtonLink>
          <dl className={styles.facts}>
            {facts.map(([label, value]) => (
              <div key={label} className={styles.fact}>
                <dt className={styles.factLabel}>{label}</dt>
                <dd className={styles.factValue}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Section labelledBy="how-title">
        <Heading id="how-title" parts={t.how} />
        <div className={styles.grid}>
          <div>
            <div className={styles.body}>
              {copy.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <h3 className={styles.stackTitle}>{t.builtWith}</h3>
            <ul className={styles.stack}>
              {project.stack.map((id) => (
                <li key={id} className={styles.tech}>
                  <TechTile id={id} size={16} />
                  {TECH[id].name}
                </li>
              ))}
            </ul>
          </div>
          <SystemDiagram project={project} locale={locale} />
        </div>
      </Section>

      <Section>
        <Link href={localeHref(locale, projectPath(next.slug))} className={styles.next}>
          <span className="flex min-w-0 flex-col gap-1">
            <span className={styles.factLabel}>{t.next}</span>
            <span className={styles.nextName}>{next.name}</span>
          </span>
          <span className={styles.nextArrow} aria-hidden="true">
            <Arrow size={18} />
          </span>
        </Link>
      </Section>
    </>
  )
}
