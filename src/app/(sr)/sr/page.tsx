import { getDictionary } from '@/i18n'
import { buildMetadata } from '@/lib/metadata'
import { ROUTES } from '@/lib/site'
import { HomeView } from '@/views/HomeView'

export const metadata = buildMetadata({
  locale: 'sr',
  path: ROUTES.home,
  ...getDictionary('sr').meta.home,
  absoluteTitle: true,
})

const Page = () => <HomeView locale="sr" />

export default Page
