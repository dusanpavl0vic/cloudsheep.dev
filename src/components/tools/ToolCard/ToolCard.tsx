import Link from 'next/link'
import { GlyphTile } from '@/components/ui/Glyph'
import type { CalculatorLogic } from '@/features/calculators'
import { getCalculatorCopy } from '@/features/calculators/texts'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { toolPath } from '@/lib/site'
import { styles } from './ToolCard.styles'

interface ToolCardProps {
  calculator: CalculatorLogic
  locale: Locale
}

export const ToolCard = ({ calculator, locale }: ToolCardProps) => {
  const { tools } = getDictionary(locale)
  const copy = getCalculatorCopy(calculator.slug, locale)
  return (
    <Link href={localeHref(locale, toolPath(calculator.slug))} className={styles.root}>
      <span className={styles.head}>
        <GlyphTile name={calculator.glyph} size={20} />
        <span className={styles.category}>{tools.categories[calculator.category]}</span>
      </span>
      <h3 className={styles.title}>{copy.title}</h3>
      <span className={styles.text}>{copy.short}</span>
    </Link>
  )
}

export const ToolGrid = ({
  calculators,
  locale,
}: {
  calculators: readonly CalculatorLogic[]
  locale: Locale
}) => (
  <ul className={styles.grid}>
    {calculators.map((calculator) => (
      <li key={calculator.slug} className="reveal">
        <ToolCard calculator={calculator} locale={locale} />
      </li>
    ))}
  </ul>
)
