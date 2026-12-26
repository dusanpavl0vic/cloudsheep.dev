import { ButtonLink } from '@/components/ui/Button'
import { LogoMark } from '@/components/ui/Logo'
import { TwoTone } from '@/components/ui/Section'
import { getDictionary, HTML_LANG, LOCALES, localeHref } from '@/i18n'
import { ROUTES } from '@/lib/site'

/** Jedan 404.html služi oba jezika, pa prikazuje obe poruke. */
export const NotFoundView = () => (
  <section className="page-container pt-page">
    <LogoMark className="size-21" />
    <h1 className="mt-6 font-mono text-[15px] font-medium text-acc">404</h1>
    <div className="mt-4 grid gap-x-12 gap-y-12 lg:grid-cols-2">
      {LOCALES.map((locale) => {
        const { notFound } = getDictionary(locale)
        return (
          <div key={locale} lang={HTML_LANG[locale]}>
            <h2 className="text-h2">
              <TwoTone parts={notFound.title} />
            </h2>
            <p className="text-lead mt-4 mb-7 max-w-[440px]">{notFound.text}</p>
            <ButtonLink href={localeHref(locale, ROUTES.home)}>{notFound.home}</ButtonLink>
          </div>
        )
      })}
    </div>
  </section>
)
