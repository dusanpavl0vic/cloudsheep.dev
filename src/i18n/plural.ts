import type { Locale } from './config'

export interface PluralForms {
  one: string
  few?: string
  other: string
}

/** `1 nedelja`, `3 nedelje`, `8 nedelja` — srpski ima tri oblika, engleski dva. */
export const plural = (locale: Locale, count: number, forms: PluralForms): string => {
  const rule = new Intl.PluralRules(locale).select(count)
  const form =
    rule === 'one' ? forms.one : rule === 'few' ? (forms.few ?? forms.other) : forms.other
  return `${count} ${form}`
}
