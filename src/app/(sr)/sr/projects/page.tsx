import { getDictionary } from '@/i18n'
import { buildMetadata } from '@/lib/metadata'
import { ROUTES } from '@/lib/site'
import { ProjectsView } from '@/views/ProjectsView'

export const metadata = buildMetadata({
  locale: 'sr',
  path: ROUTES.projects,
  ...getDictionary('sr').meta.projects,
})

const Page = () => <ProjectsView locale="sr" />

export default Page
