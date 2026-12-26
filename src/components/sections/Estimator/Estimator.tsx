import { Heading, Section } from '@/components/ui/Section'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { ROUTES } from '@/lib/site'
import { EstimatorForm } from './EstimatorForm'

export const Estimator = ({ locale }: { locale: Locale }) => {
  const { estimator } = getDictionary(locale)
  return (
    <Section id="estimator" labelledBy="estimator-title">
      <Heading id="estimator-title" eyebrow={estimator.eyebrow} parts={estimator.title} />
      <EstimatorForm
        locale={locale}
        t={estimator}
        contactHref={localeHref(locale, ROUTES.contact)}
      />
    </Section>
  )
}
