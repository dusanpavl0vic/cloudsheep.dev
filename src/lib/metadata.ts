import type { Metadata, Viewport } from 'next'
import {
  DEFAULT_LOCALE,
  HTML_LANG,
  LOCALES,
  localeHref,
  OG_LOCALE,
  type Locale,
} from '@/i18n/config'
import { SITE } from './site'

const OG_IMAGE = { url: '/og.png', width: 1200, height: 630, alt: SITE.name }

interface PageMeta {
  locale: Locale
  /** Putanja bez jezika, npr. `/projects`. */
  path: string
  title: string
  description: string
  /** Naslov početne već sadrži ime sajta. */
  absoluteTitle?: boolean
  article?: { publishedTime: string }
}

/** Canonical, hreflang i Open Graph za svaku stranicu, iz jednog mesta. */
export const buildMetadata = ({
  locale,
  path,
  title,
  description,
  absoluteTitle,
  article,
}: PageMeta): Metadata => {
  const url = localeHref(locale, path)
  const fullTitle = absoluteTitle ? title : `${title} · ${SITE.name}`
  return {
    metadataBase: new URL(SITE.url),
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(LOCALES.map((item) => [HTML_LANG[item], localeHref(item, path)])),
        'x-default': localeHref(DEFAULT_LOCALE, path),
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      locale: OG_LOCALE[locale],
      images: [OG_IMAGE],
      ...(article ? { type: 'article', ...article, authors: [SITE.owner] } : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [OG_IMAGE.url] },
    icons: {
      icon: [
        { url: '/favicon.svg', type: 'image/svg+xml' },
        { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: '/apple-touch-icon.png',
    },
    manifest: '/manifest.webmanifest',
  }
}

export const viewport: Viewport = { themeColor: '#071d45', colorScheme: 'light' }
