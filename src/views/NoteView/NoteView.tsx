import { NoteCard, NoteMeta } from '@/components/notes/NoteCard'
import { Art } from '@/components/ui/Art'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { JsonLd } from '@/components/ui/JsonLd'
import { Section } from '@/components/ui/Section'
import { NOTES, type Note } from '@/content/notes'
import { getDictionary, type Locale } from '@/i18n'
import { noteJsonLd } from '@/lib/jsonLd'
import { notePath, ROUTES } from '@/lib/site'

const MORE = 3

export const NoteView = ({ note, locale }: { note: Note; locale: Locale }) => {
  const { notes: t, common } = getDictionary(locale)
  const copy = note.copy[locale]
  return (
    <>
      <JsonLd data={noteJsonLd(note, locale)} />
      <article className="page-container pt-page">
        <div className="mx-auto max-w-[760px]">
          <Breadcrumbs
            locale={locale}
            parent={{ name: common.allNotes, path: ROUTES.notes }}
            current={{ name: copy.title, path: notePath(note.slug) }}
          />
          <p className="text-eyebrow mt-7 mb-3 text-acc">{copy.tag}</p>
          <h1 className="text-h1">{copy.title}</h1>
          <p className="mt-5">
            <NoteMeta note={note} locale={locale} />
          </p>
          <p className="text-lead mt-6 font-medium text-hd">{copy.lead}</p>
          <div className="mt-block border border-line bg-mute">
            <Art name={note.art} className="block h-auto w-full p-[6%]" />
          </div>
          <div className="text-lead mt-block flex flex-col gap-6">
            {copy.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
      <Section labelledBy="more-notes">
        <h2 id="more-notes" className="text-h3 mb-6">
          {t.more}
        </h2>
        <ul className="grid gap-5 md:grid-cols-3">
          {NOTES.filter(({ slug }) => slug !== note.slug)
            .slice(0, MORE)
            .map((item) => (
              <li key={item.slug}>
                <NoteCard note={item} locale={locale} compact />
              </li>
            ))}
        </ul>
      </Section>
    </>
  )
}
