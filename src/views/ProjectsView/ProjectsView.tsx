import { ProjectCard } from '@/components/projects/ProjectCard'
import { ProjectFilter } from '@/components/projects/ProjectFilter'
import { CallToAction } from '@/components/sections/CallToAction'
import { PageIntro } from '@/components/ui/PageIntro'
import { PROJECT_KINDS, PROJECTS } from '@/content/projects'
import { getDictionary, type Locale } from '@/i18n'

export const ProjectsView = ({ locale }: { locale: Locale }) => {
  const { projects: t } = getDictionary(locale)
  const filters = PROJECT_KINDS.filter((kind) => PROJECTS.some(({ kinds }) => kinds.includes(kind)))
  return (
    <>
      <PageIntro parts={t.title} text={t.text}>
        <ProjectFilter
          label={t.filter}
          allLabel={t.all}
          filters={filters.map((id) => ({ id, label: t.kinds[id] }))}
          items={PROJECTS.map((project) => ({
            id: project.slug,
            kinds: project.kinds,
            card: <ProjectCard project={project} locale={locale} />,
          }))}
        />
      </PageIntro>
      <CallToAction locale={locale} />
    </>
  )
}
