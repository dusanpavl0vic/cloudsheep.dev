'use client'

import type { SubmitEvent } from 'react'
import { Button } from '@/components/ui/Button'
import type { Dictionary } from '@/i18n'
import type { Locale } from '@/i18n/config'
import { cx } from '@/lib/cx'
import { SITE } from '@/lib/site'
import { styles } from './ContactForm.styles'
import { ContactDone } from './ContactDone'
import { DetailsStep, NeedStep, PlanStep } from './ContactSteps'
import { useContactForm } from './useContactForm'

interface ContactFormProps {
  locale: Locale
  t: Dictionary['contact']
  mailHint: string
}

const STEPS = [1, 2, 3] as const

export const ContactForm = ({ locale, t, mailHint }: ContactFormProps) => {
  const form = useContactForm(locale, t)
  const { brief, step, error, done, update } = form
  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    form.advance()
  }

  return (
    <div className={styles.root}>
      <div className={styles.card}>
        {done ? (
          <ContactDone
            t={t}
            name={brief.name}
            text={form.text}
            href={form.href}
            onRestart={form.restart}
          />
        ) : (
          <form onSubmit={submit} noValidate>
            <p className={styles.stepText} aria-live="polite">
              {t.step.replace('{n}', String(step))}
            </p>
            <div className={styles.progress} aria-hidden="true">
              {STEPS.map((item) => (
                <span key={item} className={cx(styles.bar, item <= step ? 'bg-pri' : 'bg-line')} />
              ))}
            </div>
            <div key={step} className={styles.step}>
              {step === 1 && <NeedStep t={t} brief={brief} update={update} />}
              {step === 2 && <PlanStep t={t} brief={brief} update={update} />}
              {step === 3 && (
                <DetailsStep t={t} brief={brief} update={update} callDays={form.callDays} />
              )}
            </div>
            <p role="alert" className={styles.error}>
              {error && t.errors[error]}
            </p>
            <div className={styles.actions}>
              {step > 1 && (
                <Button variant="secondary" onClick={form.back}>
                  {t.back}
                </Button>
              )}
              <div className={styles.submit}>
                {step === 3 && <span className={styles.hint}>{mailHint}</span>}
                <Button type="submit">{step === 3 ? t.send : t.next}</Button>
              </div>
            </div>
          </form>
        )}
      </div>

      <aside className={styles.aside}>
        <div className={styles.summary}>
          <h2 className={styles.summaryTitle}>{t.summary}</h2>
          <dl>
            {form.summary.map(({ label, value }) => (
              <div key={label} className={styles.summaryRow}>
                <dt>{label}</dt>
                <dd className={styles.summaryValue}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles.direct}>
          <p className="font-semibold text-white">{t.prefer}</p>
          <a href={`mailto:${SITE.email}`} className={styles.directLink}>
            {SITE.email}
          </a>
        </div>
      </aside>
    </div>
  )
}
