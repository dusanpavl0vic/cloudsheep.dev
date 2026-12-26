import { Heading, Section } from '@/components/ui/Section'
import { PROJECTS } from '@/content/projects'
import { TECH, TECH_IDS } from '@/content/tech'
import { getDictionary, plural, type Locale } from '@/i18n'
import { LogoBoard, type BoardItem } from './LogoBoard'

export const StackGrid = ({ locale }: { locale: Locale }) => {
  const { stack } = getDictionary(locale)

  const items: BoardItem[] = TECH_IDS.map((id) => {
    const usedIn = PROJECTS.filter((project) => project.stack.includes(id)).map(({ name }) => name)
    const category = stack.categories[TECH[id].category]
    return {
      id,
      name: TECH[id].name,
      meta: usedIn.length > 0 ? `${category} · ${stack.usedIn} ${usedIn.join(', ')}` : category,
    }
  })

  return (
    <Section id="stack" labelledBy="stack-title">
      <Heading id="stack-title" eyebrow={stack.eyebrow} parts={stack.title} text={stack.text} />
      <LogoBoard
        items={items}
        hint={stack.hint}
        summary={plural(locale, items.length, stack.count)}
      />
    </Section>
  )
}
