import type { Note } from '@/content/notes'
import type { Project } from '@/content/projects'
import type { CalculatorCopy } from '@/features/calculators'
import { HTML_LANG, localeHref, type Locale } from '@/i18n/config'
import { notePath, projectPath, SITE, toolPath } from './site'

const CONTEXT = 'https://schema.org'
const absolute = (locale: Locale, path: string) => `${SITE.url}${localeHref(locale, path)}`
const OWNER = {
  '@type': 'Person',
  name: SITE.owner,
  url: SITE.url,
  sameAs: [SITE.github, SITE.linkedin],
}

export const studioJsonLd = (locale: Locale, description: string) => ({
  '@context': CONTEXT,
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE.url}/#studio`,
      name: SITE.name,
      url: SITE.url,
      email: SITE.email,
      description,
      image: `${SITE.url}/og.png`,
      founder: OWNER,
      address: { '@type': 'PostalAddress', addressLocality: 'Niš', addressCountry: 'RS' },
      areaServed: 'Worldwide',
      knowsLanguage: ['en', 'sr'],
      sameAs: [SITE.github, SITE.linkedin],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      name: SITE.name,
      url: absolute(locale, '/'),
      inLanguage: HTML_LANG[locale],
      publisher: { '@id': `${SITE.url}/#studio` },
    },
  ],
})

export const faqJsonLd = (items: readonly { q: string; a: string }[]) => ({
  '@context': CONTEXT,
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
})

export const projectJsonLd = (project: Project, locale: Locale) => ({
  '@context': CONTEXT,
  '@type': 'SoftwareSourceCode',
  name: project.name,
  description: project.copy[locale].short,
  codeRepository: project.repo,
  url: absolute(locale, projectPath(project.slug)),
  inLanguage: HTML_LANG[locale],
  contributor: OWNER,
})

export const noteJsonLd = (note: Note, locale: Locale) => ({
  '@context': CONTEXT,
  '@type': 'BlogPosting',
  headline: note.copy[locale].title,
  description: note.copy[locale].lead,
  datePublished: note.date,
  inLanguage: HTML_LANG[locale],
  image: `${SITE.url}/og.png`,
  mainEntityOfPage: absolute(locale, notePath(note.slug)),
  author: OWNER,
})

export const toolJsonLd = (slug: string, copy: CalculatorCopy, locale: Locale) => ({
  '@context': CONTEXT,
  '@type': 'WebApplication',
  name: copy.title,
  description: copy.description,
  url: absolute(locale, toolPath(slug)),
  inLanguage: HTML_LANG[locale],
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  browserRequirements: 'Requires JavaScript',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' },
})

export const breadcrumbJsonLd = (
  locale: Locale,
  trail: readonly { name: string; path: string }[],
) => ({
  '@context': CONTEXT,
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(({ name, path }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: absolute(locale, path),
  })),
})
