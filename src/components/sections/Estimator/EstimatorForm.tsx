'use client'

import type { ReactNode } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { Chip } from '@/components/ui/Chip'
import type { Dictionary } from '@/i18n'
import { HTML_LANG, type Locale } from '@/i18n/config'
import { plural } from '@/i18n/plural'
import { cx } from '@/lib/cx'
import { styles } from './Estimator.styles'
import { featuresOf, PROJECT_TYPES, type Pace } from './Estimator.utils'
import { useEstimator } from './useEstimator'

interface EstimatorFormProps {
  locale: Locale
  t: Dictionary['estimator']
  contactHref: string
}

const PACES: readonly Pace[] = ['standard', 'focused']

const Question = ({ title, children }: { title: string; children: ReactNode }) => (
  <fieldset className={styles.question}>
    <legend className={styles.legend}>{title}</legend>
    <div className={styles.options}>{children}</div>
  </fieldset>
)

export const EstimatorForm = ({ locale, t, contactHref }: EstimatorFormProps) => {
  const { type, features, pace, weeks, phases, setType, setPace, toggleFeature } = useEstimator()
  const names: Record<string, string> = t.featureNames
  const duration = plural(locale, weeks, t.weeks)
  const brief = [
    `${t.brief}: ${t.types[type]}, ${duration}`,
    ...features.map((feature) => `- ${names[feature]}`),
    `${t.pace}: ${t.paces[pace]}`,
  ].join('\n')

  return (
    <div className={styles.root}>
      <div className={styles.form}>
        <Question title={t.type}>
          {PROJECT_TYPES.map((item) => (
            <Chip key={item} selected={item === type} onClick={() => setType(item)}>
              {t.types[item]}
            </Chip>
          ))}
        </Question>
        <Question title={t.features}>
          {featuresOf(type).map((item) => (
            <Chip key={item} selected={features.includes(item)} onClick={() => toggleFeature(item)}>
              {names[item]}
            </Chip>
          ))}
        </Question>
        <Question title={t.pace}>
          {PACES.map((item) => (
            <Chip key={item} selected={item === pace} onClick={() => setPace(item)}>
              {t.paces[item]}
            </Chip>
          ))}
        </Question>
      </div>

      <div className={styles.result}>
        <div aria-live="polite">
          <p className="text-eyebrow text-sky">{t.result}</p>
          <p className={styles.weeks}>{duration}</p>
        </div>
        <div className={styles.phases} aria-hidden="true">
          {phases.map(({ phase, share }) => (
            <span
              key={phase}
              className={styles.color[phase]}
              style={{ width: `${share * 100}%` }}
            />
          ))}
        </div>
        <ul className={styles.legendList}>
          {phases.map(({ phase, weeks: length }) => (
            <li key={phase} className={styles.legendItem}>
              <span className={cx('size-2.5 flex-none', styles.color[phase])} aria-hidden="true" />
              <span className="text-white">{t.phases[phase]}</span>
              <span className="font-mono text-[12.5px]">
                {length.toLocaleString(HTML_LANG[locale])} {t.weekShort}
              </span>
            </li>
          ))}
        </ul>
        <ButtonLink
          href={`${contactHref}?brief=${encodeURIComponent(brief)}`}
          variant="dark"
          className="mt-1"
        >
          {t.send}
        </ButtonLink>
        <p className={styles.note}>{t.note}</p>
      </div>
    </div>
  )
}
