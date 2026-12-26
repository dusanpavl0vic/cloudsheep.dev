'use client'

import type { CalculatorCopy } from '@/features/calculators'
import type { Dictionary, Locale } from '@/i18n'
import { cx } from '@/lib/cx'
import { styles } from './Calculator.styles'
import { CalculatorField } from './CalculatorField'
import { formatResult } from './formatResult'
import { useCalculator } from './useCalculator'

interface CalculatorProps {
  slug: string
  locale: Locale
  copy: Pick<CalculatorCopy, 'fields' | 'results' | 'messages'>
  labels: Pick<Dictionary['tools'], 'inputs' | 'results' | 'reset' | 'invalid' | 'units'>
}

/** Jedan prikaz za sve kalkulatore. Ne zna nijednu formulu, samo oblik iz registra. */
export const Calculator = ({ slug, locale, copy, labels }: CalculatorProps) => {
  const { fields, drafts, invalidField, outcome, setField, reset } = useCalculator(slug)
  const messages = copy.messages ?? {}

  return (
    <div className={styles.root}>
      <form className={styles.inputs} onSubmit={(event) => event.preventDefault()}>
        <div className={styles.head}>
          <h2 className={styles.heading}>{labels.inputs}</h2>
          <button type="button" onClick={reset} className={styles.reset}>
            {labels.reset}
          </button>
        </div>
        <div className={styles.fields}>
          {fields.map((field) => (
            <CalculatorField
              key={field.id}
              field={field}
              label={copy.fields[field.id] ?? field.id}
              value={drafts[field.id] ?? ''}
              invalid={invalidField === field.id}
              onChange={(value) => setField(field.id, value)}
            />
          ))}
        </div>
      </form>

      <section className={styles.results} aria-live="polite">
        <h2 className={styles.resultsHeading}>{labels.results}</h2>
        {outcome?.ok ? (
          <dl>
            {outcome.results.map((result, index) => (
              <div key={result.id} className={cx(styles.result, index === 0 && styles.resultMain)}>
                <dt className={styles.resultLabel}>{copy.results[result.id]}</dt>
                <dd
                  data-result={result.id}
                  className={cx(
                    index === 0 ? styles.valueMain : styles.value,
                    result.tone && styles.tone[result.tone],
                  )}
                >
                  {formatResult(result, { locale, units: labels.units, messages })}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className={styles.error}>
            {outcome
              ? messages[outcome.error]
              : `${labels.invalid} ${copy.fields[invalidField ?? ''] ?? ''}`}
          </p>
        )}
      </section>
    </div>
  )
}
