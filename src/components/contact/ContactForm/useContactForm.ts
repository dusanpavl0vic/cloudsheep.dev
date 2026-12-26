import { useState, useSyncExternalStore } from 'react'
import { SITE } from '@/lib/site'
import type { Dictionary } from '@/i18n'
import type { Locale } from '@/i18n/config'
import {
  checkStep,
  EMPTY_BRIEF,
  mailtoHref,
  nextCallDays,
  type Brief,
  type CallDay,
  type Step,
  type StepError,
} from './ContactForm.utils'

const INTL_LOCALE: Record<Locale, string> = { en: 'en-GB', sr: 'sr-Latn-RS' }

const noSubscription = () => () => undefined
/** Tekst koji je poslao alat za rokove (`/contact?brief=…`). Na serveru je uvek prazan. */
const useBriefFromUrl = () =>
  useSyncExternalStore(
    noSubscription,
    () => new URLSearchParams(window.location.search).get('brief') ?? '',
    () => '',
  )

export const useContactForm = (locale: Locale, t: Dictionary['contact']) => {
  const briefFromUrl = useBriefFromUrl()
  const [edits, setEdits] = useState<Partial<Brief>>({})
  const [step, setStep] = useState<Step>(1)
  const [error, setError] = useState<StepError | null>(null)
  const [done, setDone] = useState(false)
  // Datumi se računaju tek na klik, pa HTML sa servera ne zavisi od dana kad je napravljen.
  const [callDays, setCallDays] = useState<CallDay[]>([])

  const brief: Brief = { ...EMPTY_BRIEF, message: briefFromUrl, ...edits }

  const rows = [
    [t.summaryRows.need, brief.need && t.needs[brief.need].title],
    [t.summaryRows.stage, brief.stage && t.stages[brief.stage]],
    [t.summaryRows.launch, brief.launch && t.launches[brief.launch]],
    [t.summaryRows.call, brief.call],
  ] as const
  const summary = rows.map(([label, value]) => ({ label, value: value || t.empty }))

  const text = [
    ...summary.map(({ label, value }) => `${label}: ${value}`),
    '',
    brief.message.trim(),
    '',
    brief.name.trim(),
  ].join('\n')
  const href = mailtoHref(
    SITE.email,
    `${t.subject}: ${brief.need ? t.needs[brief.need].title : ''}`,
    text,
  )

  return {
    brief,
    step,
    error,
    done,
    callDays,
    summary,
    text,
    href,
    update: (patch: Partial<Brief>) => {
      setEdits((current) => ({ ...current, ...patch }))
      setError(null)
    },
    back: () => {
      setStep((current) => (current === 3 ? 2 : 1))
      setError(null)
    },
    /** Nastavlja na sledeći korak, a na poslednjem otvara aplikaciju za mejl. */
    advance: () => {
      const problem = checkStep(step, brief)
      setError(problem)
      if (problem) return
      if (step === 3) {
        window.location.href = href
        setDone(true)
        return
      }
      if (step === 2) setCallDays(nextCallDays(new Date(), INTL_LOCALE[locale]))
      setStep(step === 1 ? 2 : 3)
    },
    restart: () => {
      setEdits({ message: '' })
      setStep(1)
      setDone(false)
    },
  }
}
