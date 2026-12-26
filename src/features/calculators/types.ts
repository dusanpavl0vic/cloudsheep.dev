import type { Localized } from '@/i18n/config'
import type { GlyphName } from '@/components/ui/Glyph'

export type CalculatorCategory = 'electronics' | 'embedded' | 'robotics' | 'linux' | 'algorithms'

export type Values = Readonly<Record<string, number>>

export interface FieldOption {
  value: number
  label: string
}

export interface Field {
  id: string
  initial: number
  unit?: string
  /** Najmanja dozvoljena vrednost. Sa `exclusive` mora biti strogo veća. */
  min?: number
  max?: number
  exclusive?: boolean
  integer?: boolean
  /** Ako postoji, polje je padajuća lista. */
  options?: readonly FieldOption[]
}

/** Broj sa jedinicom ili gotov tekst (heks zapis, komanda…). */
export type Result =
  | { id: string; value: number; unit?: string; digits?: number; tone?: 'ok' | 'warn' }
  | { id: string; text: string; tone?: 'ok' | 'warn' }
  /** Tekst koji se prevodi: ključ iz `messages` tog kalkulatora. */
  | { id: string; message: string; tone?: 'ok' | 'warn' }

export type Outcome = { ok: true; results: Result[] } | { ok: false; error: string }

/** Strategija: svaki kalkulator ima isti oblik, a svoju formulu. */
export interface CalculatorLogic {
  slug: string
  category: CalculatorCategory
  glyph: GlyphName
  fields: readonly Field[]
  formula: readonly string[]
  compute: (values: Values) => Outcome
}

export interface CalculatorCopy {
  title: string
  short: string
  description: string
  fields: Record<string, string>
  results: Record<string, string>
  messages?: Record<string, string>
  notes: string[]
}

export type CalculatorText = Localized<CalculatorCopy>

export const ok = (results: Result[]): Outcome => ({ ok: true, results })
export const fail = (error: string): Outcome => ({ ok: false, error })
