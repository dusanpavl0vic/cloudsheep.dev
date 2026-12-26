import { toolRoute } from '@/app/routes/tool'

const route = toolRoute('en')

export const dynamicParams = false
export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
