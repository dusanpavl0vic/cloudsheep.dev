import { ButtonLink } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { StatusDot } from '@/components/ui/Tag'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { ROUTES } from '@/lib/site'
import { styles } from './CallToAction.styles'

/** Uska traka ispod hero sekcije. */
export const Banner = ({ locale }: { locale: Locale }) => {
  const { banner } = getDictionary(locale)
  return (
    <Section>
      <div className={styles.box}>
        <div className={styles.copy}>
          <p className={styles.status}>
            <StatusDot tone="dark" />
            {banner.status}
          </p>
          <p className={styles.text}>{banner.text}</p>
        </div>
        <ButtonLink href={localeHref(locale, ROUTES.contact)} variant="dark">
          {banner.cta}
        </ButtonLink>
      </div>
    </Section>
  )
}

/** Završni poziv pred futerom. */
export const CallToAction = ({ locale }: { locale: Locale }) => {
  const { cta, common } = getDictionary(locale)
  return (
    <Section>
      <div className={styles.boxLarge}>
        <h2 className={styles.title}>
          {cta.title[0]} <span className="text-sky">{cta.title[1]}</span>
        </h2>
        <div className={styles.actions}>
          <ButtonLink href={localeHref(locale, ROUTES.contact)} variant="dark">
            {cta.primary}
          </ButtonLink>
          <ButtonLink href={localeHref(locale, ROUTES.projects)} variant="ghost">
            {common.viewWork}
          </ButtonLink>
        </div>
      </div>
    </Section>
  )
}
