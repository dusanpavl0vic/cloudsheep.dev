import { getDictionary } from '@/i18n'
import { buildMetadata } from '@/lib/metadata'
import { ROUTES } from '@/lib/site'
import { ContactView } from '@/views/ContactView'

export const metadata = buildMetadata({
  locale: 'sr',
  path: ROUTES.contact,
  ...getDictionary('sr').meta.contact,
})

const Page = () => <ContactView locale="sr" />

export default Page
