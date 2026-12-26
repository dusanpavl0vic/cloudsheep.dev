import { ToolGrid } from '@/components/tools/ToolCard'
import { Heading, Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { CALCULATORS } from '@/features/calculators'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { ROUTES } from '@/lib/site'

/** Po jedan ili dva iz svake oblasti, da se vidi širina. */
const PREVIEW = [
  'voltage-divider',
  'timer-pwm',
  'battery-life',
  'differential-drive',
  'chmod',
  'complexity',
]

export const ToolsPreview = ({ locale }: { locale: Locale }) => {
  const { tools, common } = getDictionary(locale)
  return (
    <Section id="tools" labelledBy="tools-title">
      <Heading
        id="tools-title"
        eyebrow={tools.eyebrow}
        parts={tools.title}
        text={tools.text}
        aside={<TextLink href={localeHref(locale, ROUTES.tools)}>{common.allTools}</TextLink>}
      />
      <div className="mt-block">
        <ToolGrid
          calculators={CALCULATORS.filter(({ slug }) => PREVIEW.includes(slug))}
          locale={locale}
        />
      </div>
    </Section>
  )
}
