import { getDictionary } from '@/i18n'
import { buildMetadata } from '@/lib/metadata'
import { ROUTES } from '@/lib/site'
import { ProjectsView } from '@/views/ProjectsView'

export const metadata = buildMetadata({
  locale: 'en',
  path: ROUTES.projects,
  ...getDictionary('en').meta.projects,
})

const Page = () => <ProjectsView locale="en" />

export default Page
