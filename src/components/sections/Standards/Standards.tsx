import Image from 'next/image'
import { Heading, Section } from '@/components/ui/Section'
import { StatusDot } from '@/components/ui/Tag'
import { PROJECTS } from '@/content/projects'
import { TECH } from '@/content/tech'
import { CALCULATORS } from '@/features/calculators'
import { getDictionary, type Locale } from '@/i18n'
import { styles } from './Standards.styles'

/** Brojevi se računaju iz sadržaja, pa ne mogu da zastare ni da preteraju. */
const COUNTS = {
  projects: PROJECTS.length,
  languages: new Set(
    PROJECTS.flatMap(({ stack }) => stack).filter((id) => TECH[id].category === 'language'),
  ).size,
  tools: CALCULATORS.length,
  cookies: 0,
}

export const Standards = ({ locale }: { locale: Locale }) => {
  const { standards: t } = getDictionary(locale)
  return (
    <Section labelledBy="standards-title">
      <div className={styles.grid}>
        <div className={styles.copy}>
          <Heading id="standards-title" eyebrow={t.eyebrow} parts={t.title} text={t.text} />
          <div className={styles.degree}>
            <Image src="/fe-seal.webp" alt={t.sealAlt} width={56} height={56} />
            <p className={styles.degreeText}>
              <b className={styles.degreeTitle}>{t.degree}</b>
              {t.degreeText}
            </p>
          </div>
        </div>
        <div className={styles.panel}>
          <div className={styles.panelHead}>
            <span className={styles.panelName}>{t.panel}</span>
            <span className={styles.passed}>
              <StatusDot />
              {t.passed}
            </span>
          </div>
          <dl className={styles.counts}>
            {(Object.keys(COUNTS) as (keyof typeof COUNTS)[]).map((key) => (
              <div key={key} className={styles.count}>
                <dt className={styles.countLabel}>{t.counts[key]}</dt>
                <dd className={styles.countValue}>{COUNTS[key]}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.checks}>
            <h3 className={styles.checksTitle}>{t.checksTitle}</h3>
            <ul>
              {t.checks.map((check) => (
                <li key={check} className={styles.check}>
                  <span>{check}</span>
                  <span className={styles.bar} aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
