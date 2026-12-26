import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CALCULATORS, getCalculator } from '@/features/calculators'
import { getCalculatorCopy } from '@/features/calculators/texts'
import type { Locale } from '@/i18n/config'
import { buildMetadata } from '@/lib/metadata'
import { toolPath } from '@/lib/site'
import { ToolView } from '@/views/ToolView'
import type { SlugProps } from './types'

const find = async ({ params }: SlugProps) => getCalculator((await params).slug) ?? notFound()

export const toolRoute = (locale: Locale) => ({
  generateStaticParams: () => CALCULATORS.map(({ slug }) => ({ slug })),
  generateMetadata: async (props: SlugProps): Promise<Metadata> => {
    const { slug } = await find(props)
    const { title, description } = getCalculatorCopy(slug, locale)
    return buildMetadata({ locale, path: toolPath(slug), title, description })
  },
  Page: async (props: SlugProps) => <ToolView calculator={await find(props)} locale={locale} />,
})
