import { ButtonLink } from '@/components/ui/Button'
import { TwoTone } from '@/components/ui/Section'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { ROUTES } from '@/lib/site'
import { HeroVisual } from './HeroVisual'
import { styles } from './Hero.styles'

export const Hero = ({ locale }: { locale: Locale }) => {
  const { hero, common } = getDictionary(locale)
  return (
    <section className={styles.root}>
      <div className={styles.copy}>
        <p className="text-eyebrow text-acc">{hero.eyebrow}</p>
        <h1 className="text-hero">
          <TwoTone parts={hero.title} />
        </h1>
        <p className={styles.lead}>{hero.lead}</p>
        <div className={styles.actions}>
          <ButtonLink href={localeHref(locale, ROUTES.contact)}>{common.startProject}</ButtonLink>
          <ButtonLink href={localeHref(locale, ROUTES.projects)} variant="secondary">
            {common.viewWork}
          </ButtonLink>
        </div>
        <ul className={styles.points}>
          {hero.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
      <HeroVisual locale={locale} />
    </section>
  )
}
