import { getDictionary } from '@/i18n'
import { buildMetadata } from '@/lib/metadata'
import { ROUTES } from '@/lib/site'
import { HomeView } from '@/views/HomeView'

export const metadata = buildMetadata({
  locale: 'en',
  path: ROUTES.home,
  ...getDictionary('en').meta.home,
  absoluteTitle: true,
})

const Page = () => <HomeView locale="en" />

export default Page
