import { useState } from 'react'
import { getCalculator } from '@/features/calculators'
import { findInvalidField } from '@/features/calculators/validate'

type Drafts = Record<string, string>

/** Prazno polje nije nula: `Number('')` bi vratio 0. */
const toNumber = (draft: string | undefined): number => (draft?.trim() ? Number(draft) : NaN)

/** Stanje je samo ono što je korisnik uneo. Rezultat se izvodi pri svakom renderu. */
export const useCalculator = (slug: string) => {
  const calculator = getCalculator(slug)
  if (!calculator) throw new Error(`Nepoznat kalkulator: ${slug}`)

  const initial = (): Drafts =>
    Object.fromEntries(calculator.fields.map((field) => [field.id, String(field.initial)]))
  const [drafts, setDrafts] = useState(initial)

  const values = Object.fromEntries(calculator.fields.map(({ id }) => [id, toNumber(drafts[id])]))
  const invalidField = findInvalidField(calculator.fields, values)

  return {
    fields: calculator.fields,
    drafts,
    invalidField,
    outcome: invalidField === null ? calculator.compute(values) : null,
    setField: (id: string, value: string) => setDrafts((current) => ({ ...current, [id]: value })),
    reset: () => setDrafts(initial()),
  }
}
