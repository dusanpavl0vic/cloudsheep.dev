import Link from 'next/link'
import { Arrow } from '@/components/ui/Arrow'
import { JsonLd } from '@/components/ui/JsonLd'
import { localeHref, type Locale } from '@/i18n/config'
import { breadcrumbJsonLd } from '@/lib/jsonLd'

interface BreadcrumbsProps {
  locale: Locale
  parent: { name: string; path: string }
  current: { name: string; path: string }
}

/** Povratak na listu, uz iste podatke za pretraživače. */
export const Breadcrumbs = ({ locale, parent, current }: BreadcrumbsProps) => (
  <>
    <JsonLd data={breadcrumbJsonLd(locale, [parent, current])} />
    <Link
      href={localeHref(locale, parent.path)}
      className="inline-flex min-h-8 items-center gap-2 text-[15px] font-semibold text-pri underline-offset-4 hover:underline"
    >
      <Arrow direction="left" />
      {parent.name}
    </Link>
  </>
)
