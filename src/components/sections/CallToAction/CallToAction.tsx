import { ButtonLink } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { ROUTES } from '@/lib/site'
import { styles } from './CallToAction.styles'

/** Poziv da se piše mejl, pred futerom. */
export const CallToAction = ({ locale }: { locale: Locale }) => {
  const { cta, common } = getDictionary(locale)
  return (
    <Section>
      <div className={styles.box}>
        <h2 className={styles.title}>
          {cta.title[0]} <span className="text-sky">{cta.title[1]}</span>
        </h2>
        <ButtonLink href={localeHref(locale, ROUTES.contact)} variant="dark">
          {common.write}
        </ButtonLink>
      </div>
    </Section>
  )
}
