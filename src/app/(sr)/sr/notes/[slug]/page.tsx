import { noteRoute } from '@/app/routes/note'

const route = noteRoute('sr')

export const dynamicParams = false
export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
