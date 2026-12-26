import { Calculator } from '@/components/tools/Calculator'
import { ToolGrid } from '@/components/tools/ToolCard'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { JsonLd } from '@/components/ui/JsonLd'
import { Section } from '@/components/ui/Section'
import { CALCULATORS, type CalculatorLogic } from '@/features/calculators'
import { getCalculatorCopy } from '@/features/calculators/texts'
import { getDictionary, type Locale } from '@/i18n'
import { toolJsonLd } from '@/lib/jsonLd'
import { ROUTES, toolPath } from '@/lib/site'
import { styles } from './ToolView.styles'

const RELATED = 3

/** Prvo iz iste oblasti, pa ostali redom. */
const relatedTo = (current: CalculatorLogic) => {
  const others = CALCULATORS.filter(({ slug }) => slug !== current.slug)
  const same = others.filter(({ category }) => category === current.category)
  return [...same, ...others.filter((item) => !same.includes(item))].slice(0, RELATED)
}

export const ToolView = ({
  calculator,
  locale,
}: {
  calculator: CalculatorLogic
  locale: Locale
}) => {
  const { tools: t } = getDictionary(locale)
  const copy = getCalculatorCopy(calculator.slug, locale)
  const { inputs, results, reset, invalid, units } = t
  return (
    <>
      <JsonLd data={toolJsonLd(calculator.slug, copy, locale)} />
      <section className="pt-page">
        <div className="page-container">
          <Breadcrumbs
            locale={locale}
            parent={{ name: t.eyebrow, path: ROUTES.tools }}
            current={{ name: copy.title, path: toolPath(calculator.slug) }}
          />
          <p className={styles.category}>{t.categories[calculator.category]}</p>
          <h1 className="text-h1">{copy.title}</h1>
          <p className={styles.lead}>{copy.description}</p>
          <div className="mt-block">
            <Calculator
              slug={calculator.slug}
              locale={locale}
              copy={{ fields: copy.fields, results: copy.results, messages: copy.messages }}
              labels={{ inputs, results, reset, invalid, units }}
            />
          </div>
          <div className={styles.info}>
            <div>
              <h2 className={styles.infoTitle}>{t.formula}</h2>
              <pre className={styles.formula} tabIndex={0} role="region" aria-label={t.formula}>
                {calculator.formula.join('\n')}
              </pre>
            </div>
            <div>
              <h2 className={styles.infoTitle}>{t.notes}</h2>
              <ul className={styles.notes}>
                {copy.notes.map((note) => (
                  <li key={note} className={styles.note}>
                    {note}
                  </li>
                ))}
              </ul>
              <p className={styles.private}>{t.private}</p>
            </div>
          </div>
        </div>
      </section>
      <Section labelledBy="more-tools">
        <h2 id="more-tools" className="text-h3 mb-6">
          {t.more}
        </h2>
        <ToolGrid calculators={relatedTo(calculator)} locale={locale} />
      </Section>
    </>
  )
}
