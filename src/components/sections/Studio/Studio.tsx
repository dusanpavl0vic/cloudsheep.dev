import { ButtonLink } from '@/components/ui/Button'
import { LogoMark } from '@/components/ui/Logo'
import { Heading, Section } from '@/components/ui/Section'
import { getDictionary, type Locale } from '@/i18n'
import { SITE } from '@/lib/site'
import { styles } from './Studio.styles'

export const Studio = ({ locale }: { locale: Locale }) => {
  const { studio: t } = getDictionary(locale)
  return (
    <Section id="studio" labelledBy="studio-title">
      <div className={styles.grid}>
        <div className={styles.copy}>
          <Heading id="studio-title" eyebrow={t.eyebrow} parts={t.title} text={t.text} />
          <p className={styles.quote}>{t.quote}</p>
        </div>
        <article className={styles.card}>
          <div className={styles.portrait}>
            <LogoMark className={styles.mark} />
          </div>
          <div className={styles.body}>
            <p className={styles.place}>{t.place}</p>
            <h3 className={styles.name}>{SITE.owner}</h3>
            <p className={styles.role}>{t.role}</p>
            <p className={styles.degree}>{t.degree}</p>
            <div className={styles.links}>
              <ButtonLink href={SITE.github} variant="secondary" size="sm">
                GitHub
              </ButtonLink>
              <ButtonLink href={SITE.linkedin} variant="secondary" size="sm">
                LinkedIn
              </ButtonLink>
            </div>
          </div>
        </article>
      </div>
    </Section>
  )
}
