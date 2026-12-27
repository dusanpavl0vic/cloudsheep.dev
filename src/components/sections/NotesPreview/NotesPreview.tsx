import Link from 'next/link'
import { NoteMeta } from '@/components/notes/NoteCard'
import { Arrow } from '@/components/ui/Arrow'
import { Heading, Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { NOTES } from '@/content/notes'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { formatDate } from '@/lib/formatDate'
import { notePath, ROUTES } from '@/lib/site'
import { styles } from './NotesPreview.styles'

const ROWS = 3

export const NotesPreview = ({ locale }: { locale: Locale }) => {
  const { notes: t, common } = getDictionary(locale)
  const [featured, ...others] = NOTES
  if (!featured) return null
  const copy = featured.copy[locale]
  return (
    <Section labelledBy="notes-title">
      <Heading
        id="notes-title"
        eyebrow={t.eyebrow}
        parts={t.title}
        aside={<TextLink href={localeHref(locale, ROUTES.notes)}>{common.allNotes}</TextLink>}
      />
      <div className={styles.grid}>
        <Link href={localeHref(locale, notePath(featured.slug))} className={styles.featured}>
          <span className={styles.number} aria-hidden="true">
            01
          </span>
          <span className={styles.featuredHead}>
            <span className={styles.featuredTag}>{copy.tag}</span>
            <time dateTime={featured.date} className={styles.featuredMeta}>
              {formatDate(featured.date, locale)}
            </time>
          </span>
          <h3 className={styles.featuredTitle}>{copy.title}</h3>
          <span className={styles.featuredLead}>{copy.lead}</span>
          <span className={styles.featuredLink}>
            {t.read}
            <Arrow />
          </span>
        </Link>
        <ul className={styles.rows}>
          {others.slice(0, ROWS).map((note) => (
            <li key={note.slug} className={styles.rowItem}>
              <Link href={localeHref(locale, notePath(note.slug))} className={styles.row}>
                <span className={styles.rowText}>
                  <span className={styles.rowTag}>{note.copy[locale].tag}</span>
                  <h3 className={styles.rowTitle}>{note.copy[locale].title}</h3>
                  <NoteMeta note={note} locale={locale} />
                </span>
                <span className={styles.rowArrow} aria-hidden="true">
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
