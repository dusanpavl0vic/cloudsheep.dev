import { getDictionary } from '@/i18n'
import { buildMetadata } from '@/lib/metadata'
import { ROUTES } from '@/lib/site'
import { NotesView } from '@/views/NotesView'

export const metadata = buildMetadata({
  locale: 'en',
  path: ROUTES.notes,
  ...getDictionary('en').meta.notes,
})

const Page = () => <NotesView locale="en" />

export default Page
