import { getDictionary } from '@/i18n'
import { buildMetadata } from '@/lib/metadata'
import { ROUTES } from '@/lib/site'
import { ToolsView } from '@/views/ToolsView'

export const metadata = buildMetadata({
  locale: 'sr',
  path: ROUTES.tools,
  ...getDictionary('sr').meta.tools,
})

const Page = () => <ToolsView locale="sr" />

export default Page
