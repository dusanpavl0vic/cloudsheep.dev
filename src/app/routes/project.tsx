import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PROJECTS } from '@/content/projects'
import type { Locale } from '@/i18n/config'
import { buildMetadata } from '@/lib/metadata'
import { projectPath } from '@/lib/site'
import { ProjectView } from '@/views/ProjectView'
import type { SlugProps } from './types'

const find = async ({ params }: SlugProps) => {
  const { slug } = await params
  return PROJECTS.find((project) => project.slug === slug) ?? notFound()
}

/** Ista ruta za oba jezika; razlikuje se samo `locale`. */
export const projectRoute = (locale: Locale) => ({
  generateStaticParams: () => PROJECTS.map(({ slug }) => ({ slug })),
  generateMetadata: async (props: SlugProps): Promise<Metadata> => {
    const project = await find(props)
    return buildMetadata({
      locale,
      path: projectPath(project.slug),
      title: project.name,
      description: project.copy[locale].short,
    })
  },
  Page: async (props: SlugProps) => <ProjectView project={await find(props)} locale={locale} />,
})
