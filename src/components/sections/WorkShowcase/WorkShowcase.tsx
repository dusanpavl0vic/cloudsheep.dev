import { Heading, Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { FEATURED_PROJECTS } from '@/content/projects'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { ROUTES } from '@/lib/site'
import { ShowcasePlayer } from './ShowcasePlayer'
import { ShowcaseProject } from './ShowcaseProject'

export const WorkShowcase = ({ locale }: { locale: Locale }) => {
  const { work, common } = getDictionary(locale)
  return (
    <Section variant="band" id="work" labelledBy="work-title">
      <Heading
        id="work-title"
        tone="dark"
        eyebrow={work.eyebrow}
        parts={work.title}
        aside={
          <TextLink href={localeHref(locale, ROUTES.projects)} tone="dark">
            {common.allProjects}
          </TextLink>
        }
      />
      <ShowcasePlayer
        labels={{ list: work.label, pause: work.pause, play: work.play }}
        tabs={FEATURED_PROJECTS.map((project) => ({
          name: project.name,
          category: project.copy[locale].category,
        }))}
        panels={FEATURED_PROJECTS.map((project) => (
          <ShowcaseProject key={project.slug} project={project} locale={locale} />
        ))}
      />
    </Section>
  )
}
