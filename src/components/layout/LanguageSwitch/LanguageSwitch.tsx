'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  HTML_LANG,
  LOCALES,
  LOCALE_NAMES,
  localeHref,
  stripLocale,
  type Locale,
} from '@/i18n/config'
import { cx } from '@/lib/cx'
import { styles } from './LanguageSwitch.styles'

interface LanguageSwitchProps {
  locale: Locale
  label: string
  tone?: keyof typeof styles.tone
}

/** Obični linkovi na istu stranicu na drugom jeziku, pa ih prate i pretraživači. */
export const LanguageSwitch = ({ locale, label, tone = 'light' }: LanguageSwitchProps) => {
  const path = stripLocale(usePathname())
  const look = styles.tone[tone]
  return (
    <div role="group" aria-label={label} className={look.root}>
      {LOCALES.map((item) => (
        <Link
          key={item}
          href={localeHref(item, path)}
          hrefLang={HTML_LANG[item]}
          lang={HTML_LANG[item]}
          aria-current={item === locale ? 'true' : undefined}
          className={cx(look.link, item === locale ? look.on : look.off)}
        >
          {tone === 'light' ? (
            <>
              <span aria-hidden="true">{LOCALE_NAMES[item].short}</span>
              <span className="sr-only">{LOCALE_NAMES[item].full}</span>
            </>
          ) : (
            LOCALE_NAMES[item].full
          )}
        </Link>
      ))}
    </div>
  )
}
