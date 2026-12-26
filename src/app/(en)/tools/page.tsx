import { getDictionary } from '@/i18n'
import { buildMetadata } from '@/lib/metadata'
import { ROUTES } from '@/lib/site'
import { ToolsView } from '@/views/ToolsView'

export const metadata = buildMetadata({
  locale: 'en',
  path: ROUTES.tools,
  ...getDictionary('en').meta.tools,
})

const Page = () => <ToolsView locale="en" />

export default Page
