import type { Result } from '@/features/calculators'
import type { Locale } from '@/i18n/config'

const INTL_LOCALE: Record<Locale, string> = { en: 'en-US', sr: 'sr-Latn-RS' }

interface FormatContext {
  locale: Locale
  /** Jedinice koje se prevode: godine, dani… Ostale (V, Hz) su iste svuda. */
  units: Record<string, string>
  messages: Record<string, string>
}

export const formatResult = (
  result: Result,
  { locale, units, messages }: FormatContext,
): string => {
  if ('text' in result) return result.text
  if ('message' in result) return messages[result.message] ?? result.message
  const { value, unit, digits } = result
  // Bez zadatog broja decimala: četiri značajne cifre, dovoljno za tolerancije delova.
  const options =
    digits === undefined ? { maximumSignificantDigits: 4 } : { maximumFractionDigits: digits }
  const number = new Intl.NumberFormat(INTL_LOCALE[locale], {
    ...options,
    signDisplay: 'negative',
    // Bez separatora hiljada: „3.599” bi na srpskom ličilo na decimalan broj.
    useGrouping: false,
  }).format(value)
  return unit ? `${number}\u00a0${units[unit] ?? unit}` : number
}
