import { Art } from '@/components/ui/Art'
import { GlyphTile } from '@/components/ui/Glyph'
import { Heading, Section } from '@/components/ui/Section'
import { Tabs } from '@/components/ui/Tabs'
import { TechTile } from '@/components/ui/TechIcon'
import { TextLink } from '@/components/ui/TextLink'
import { DISCIPLINES } from '@/content/disciplines'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { ROUTES } from '@/lib/site'
import { ProcessPanel } from './ProcessPanel'
import { styles } from './Disciplines.styles'

export const Disciplines = ({ locale }: { locale: Locale }) => {
  const { disciplines: t, nav } = getDictionary(locale)

  const panels = DISCIPLINES.map(({ id, glyph, art, tech, link }) => {
    const copy = t.items[id]
    return (
      <article key={id} className={styles.panel}>
        <div className={styles.copy}>
          <GlyphTile name={glyph} size={28} />
          <h3 className="text-h3">{copy.title}</h3>
          <p className={styles.text}>{copy.text}</p>
          <ul className={styles.points}>
            {copy.points.map((point) => (
              <li key={point} className={styles.point}>
                {point}
              </li>
            ))}
          </ul>
          <div className={styles.footer}>
            <TextLink href={localeHref(locale, ROUTES[link])}>
              {link === 'tools' ? t.tryTools : t.explore}
            </TextLink>
            <span className={styles.tech}>
              {tech.map((item) => (
                <TechTile key={item} id={item} />
              ))}
            </span>
          </div>
        </div>
        <div className={styles.visual}>
          <Art name={art} className={styles.art} />
        </div>
      </article>
    )
  })

  return (
    <Section id="services" labelledBy="services-title">
      <Heading id="services-title" eyebrow={t.eyebrow} parts={t.title} />
      <div className="mt-block">
        <Tabs
          label={t.label}
          tabs={[...DISCIPLINES.map(({ id }) => t.items[id].label), nav.process]}
          panels={[...panels, <ProcessPanel key="process" locale={locale} />]}
        />
      </div>
    </Section>
  )
}
