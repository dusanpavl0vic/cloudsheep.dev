import { NoteCard } from '@/components/notes/NoteCard'
import { PageIntro } from '@/components/ui/PageIntro'
import { NOTES } from '@/content/notes'
import { getDictionary, type Locale } from '@/i18n'

export const NotesView = ({ locale }: { locale: Locale }) => {
  const { notes: t } = getDictionary(locale)
  return (
    <PageIntro parts={t.title} text={t.text}>
      <ul className="mt-block grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {NOTES.map((note) => (
          <li key={note.slug} className="reveal">
            <NoteCard note={note} locale={locale} as="h2" />
          </li>
        ))}
      </ul>
    </PageIntro>
  )
}
