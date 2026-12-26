import Link from 'next/link'
import { Art } from '@/components/ui/Art'
import type { Note } from '@/content/notes'
import { getDictionary, localeHref, type Locale } from '@/i18n'
import { formatDate } from '@/lib/formatDate'
import { notePath } from '@/lib/site'
import { styles } from './NoteCard.styles'

interface NoteCardProps {
  note: Note
  locale: Locale
  compact?: boolean
  /** Nivo naslova zavisi od stranice: `h2` odmah ispod `h1`. */
  as?: 'h2' | 'h3'
}

export const NoteMeta = ({ note, locale }: { note: Note; locale: Locale }) => {
  const { common } = getDictionary(locale)
  return (
    <span className={styles.meta}>
      <time dateTime={note.date}>{formatDate(note.date, locale)}</time> · {note.minutes}{' '}
      {common.minRead}
    </span>
  )
}

export const NoteCard = ({ note, locale, compact = false, as: Title = 'h3' }: NoteCardProps) => {
  const copy = note.copy[locale]
  return (
    <Link href={localeHref(locale, notePath(note.slug))} className={styles.root}>
      {!compact && (
        <span className={styles.visual}>
          <Art name={note.art} className={styles.art} />
        </span>
      )}
      <span className={styles.body}>
        <span className={styles.tag}>{copy.tag}</span>
        <Title className={styles.title}>{copy.title}</Title>
        {!compact && <span className={styles.lead}>{copy.lead}</span>}
        <span className={styles.foot}>
          <NoteMeta note={note} locale={locale} />
        </span>
      </span>
    </Link>
  )
}
