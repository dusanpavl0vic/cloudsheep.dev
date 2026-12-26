import type { Locale } from '@/i18n/config'

const INTL_LOCALE: Record<Locale, string> = { en: 'en-US', sr: 'sr-Latn-RS' }

export const formatDate = (iso: string, locale: Locale): string =>
  new Intl.DateTimeFormat(INTL_LOCALE[locale], { dateStyle: 'medium', timeZone: 'UTC' }).format(
    new Date(iso),
  )
