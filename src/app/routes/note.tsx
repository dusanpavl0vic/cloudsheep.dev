import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { NOTES } from '@/content/notes'
import type { Locale } from '@/i18n/config'
import { buildMetadata } from '@/lib/metadata'
import { notePath } from '@/lib/site'
import { NoteView } from '@/views/NoteView'
import type { SlugProps } from './types'

const find = async ({ params }: SlugProps) => {
  const { slug } = await params
  return NOTES.find((note) => note.slug === slug) ?? notFound()
}

export const noteRoute = (locale: Locale) => ({
  generateStaticParams: () => NOTES.map(({ slug }) => ({ slug })),
  generateMetadata: async (props: SlugProps): Promise<Metadata> => {
    const note = await find(props)
    const { title, lead } = note.copy[locale]
    return buildMetadata({
      locale,
      path: notePath(note.slug),
      title,
      description: lead,
      article: { publishedTime: note.date },
    })
  },
  Page: async (props: SlugProps) => <NoteView note={await find(props)} locale={locale} />,
})
