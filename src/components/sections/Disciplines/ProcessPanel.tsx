import { GlyphTile } from '@/components/ui/Glyph'
import { TextLink } from '@/components/ui/TextLink'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { pad } from '@/lib/pad'
import { ROUTES } from '@/lib/site'
import { styles } from './Disciplines.styles'

export const ProcessPanel = ({ locale }: { locale: Locale }) => {
  const { process, disciplines } = getDictionary(locale)
  return (
    <article className={styles.panel}>
      <div className={styles.copy}>
        <GlyphTile name="build" size={28} />
        <h3 className="text-h3">{process.title}</h3>
        <p className={styles.text}>{process.text}</p>
        <TextLink href={localeHref(locale, ROUTES.contact)}>{disciplines.startCall}</TextLink>
      </div>
      <ol className={styles.steps}>
        {process.steps.map((step, index) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.stepNumber}>{pad(index + 1)}</span>
            <div>
              <p className={styles.stepTitle}>{step.title}</p>
              <p className={styles.stepText}>{step.text}</p>
              <p className={styles.stepOut}>→ {step.out}</p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  )
}
