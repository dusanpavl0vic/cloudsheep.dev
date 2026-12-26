import { getDictionary } from '@/i18n'
import { buildMetadata } from '@/lib/metadata'
import { ROUTES } from '@/lib/site'
import { ContactView } from '@/views/ContactView'

export const metadata = buildMetadata({
  locale: 'en',
  path: ROUTES.contact,
  ...getDictionary('en').meta.contact,
})

const Page = () => <ContactView locale="en" />

export default Page
