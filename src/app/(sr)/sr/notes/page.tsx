import { getDictionary } from '@/i18n'
import { buildMetadata } from '@/lib/metadata'
import { ROUTES } from '@/lib/site'
import { NotesView } from '@/views/NotesView'

export const metadata = buildMetadata({
  locale: 'sr',
  path: ROUTES.notes,
  ...getDictionary('sr').meta.notes,
})

const Page = () => <NotesView locale="sr" />

export default Page
