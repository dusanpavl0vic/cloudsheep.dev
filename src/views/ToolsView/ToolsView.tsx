import { CallToAction } from '@/components/sections/CallToAction'
import { ToolGrid } from '@/components/tools/ToolCard'
import { PageIntro } from '@/components/ui/PageIntro'
import { CALCULATORS } from '@/features/calculators'
import { getDictionary, type Locale } from '@/i18n'

export const ToolsView = ({ locale }: { locale: Locale }) => {
  const { tools: t } = getDictionary(locale)
  const categories = [...new Set(CALCULATORS.map(({ category }) => category))]
  return (
    <>
      <PageIntro parts={t.pageTitle} text={t.text}>
        {categories.map((category) => (
          <section
            key={category}
            aria-labelledby={`tools-${category}`}
            className="mt-[calc(var(--space-block)*1.6)]"
          >
            <h2 id={`tools-${category}`} className="text-h3 mb-6">
              {t.categories[category]}
            </h2>
            <ToolGrid
              calculators={CALCULATORS.filter((item) => item.category === category)}
              locale={locale}
            />
          </section>
        ))}
        <p className="mt-block text-[15px] text-tx-3">{t.private}</p>
      </PageIntro>
      <CallToAction locale={locale} />
    </>
  )
}
