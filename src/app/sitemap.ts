import type { MetadataRoute } from 'next'
import { NOTES } from '@/content/notes'
import { PROJECTS } from '@/content/projects'
import { CALCULATORS } from '@/features/calculators'
import { HTML_LANG, LOCALES, localeHref, type Locale } from '@/i18n/config'
import { notePath, projectPath, ROUTES, SITE, toolPath } from '@/lib/site'

export const dynamic = 'force-static'

const PATHS = [
  ROUTES.home,
  ROUTES.projects,
  ROUTES.tools,
  ROUTES.notes,
  ROUTES.contact,
  ...PROJECTS.map(({ slug }) => projectPath(slug)),
  ...CALCULATORS.map(({ slug }) => toolPath(slug)),
  ...NOTES.map(({ slug }) => notePath(slug)),
]

const absolute = (locale: Locale, path: string) => `${SITE.url}${localeHref(locale, path)}`

const sitemap = (): MetadataRoute.Sitemap =>
  PATHS.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: absolute(locale, path),
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((item) => [HTML_LANG[item], absolute(item, path)]),
        ),
      },
    })),
  )

export default sitemap
