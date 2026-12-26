export const LOCALES = ['en', 'sr'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'en'

/** Vrednost koja postoji na svakom jeziku. TypeScript prijavljuje prevod koji fali. */
export type Localized<T> = Record<Locale, T>

export const HTML_LANG: Localized<string> = { en: 'en', sr: 'sr-Latn' }
export const OG_LOCALE: Localized<string> = { en: 'en_US', sr: 'sr_RS' }
export const LOCALE_NAMES: Localized<{ short: string; full: string }> = {
  en: { short: 'EN', full: 'English' },
  sr: { short: 'SR', full: 'Srpski' },
}

/** `/projects` → `/projects` (en) ili `/sr/projects` (sr). */
export const localeHref = (locale: Locale, path: string): string => {
  if (locale === DEFAULT_LOCALE) return path
  const rest = path === '/' ? '' : path.startsWith('/#') ? path.slice(1) : path
  return `/${locale}${rest}`
}

/** Skida prefiks jezika sa putanje: `/sr/projects` → `/projects`. */
export const stripLocale = (pathname: string): string => {
  const match = /^\/sr(?=\/|$)(.*)$/.exec(pathname)
  return match ? match[1] || '/' : pathname
}
