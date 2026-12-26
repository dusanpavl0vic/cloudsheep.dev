import { Banner, CallToAction } from '@/components/sections/CallToAction'
import { Disciplines } from '@/components/sections/Disciplines'
import { Estimator } from '@/components/sections/Estimator'
import { Faq } from '@/components/sections/Faq'
import { Hero } from '@/components/sections/Hero'
import { NotesPreview } from '@/components/sections/NotesPreview'
import { StackGrid } from '@/components/sections/StackGrid'
import { Standards } from '@/components/sections/Standards'
import { Studio } from '@/components/sections/Studio'
import { ToolsPreview } from '@/components/sections/ToolsPreview'
import { WorkShowcase } from '@/components/sections/WorkShowcase'
import { JsonLd } from '@/components/ui/JsonLd'
import { getDictionary, type Locale } from '@/i18n'
import { studioJsonLd } from '@/lib/jsonLd'

export const HomeView = ({ locale }: { locale: Locale }) => (
  <>
    <JsonLd data={studioJsonLd(locale, getDictionary(locale).meta.home.description)} />
    <Hero locale={locale} />
    <Banner locale={locale} />
    <Disciplines locale={locale} />
    <WorkShowcase locale={locale} />
    <ToolsPreview locale={locale} />
    <StackGrid locale={locale} />
    <Standards locale={locale} />
    <Studio locale={locale} />
    <Estimator locale={locale} />
    <NotesPreview locale={locale} />
    <Faq locale={locale} />
    <CallToAction locale={locale} />
  </>
)
