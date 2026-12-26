import { ContactForm } from '@/components/contact/ContactForm'
import { PageIntro } from '@/components/ui/PageIntro'
import { getDictionary, type Locale } from '@/i18n'

export const ContactView = ({ locale }: { locale: Locale }) => {
  const { contact, common } = getDictionary(locale)
  return (
    <PageIntro eyebrow={contact.eyebrow} parts={contact.title} text={contact.text}>
      <ContactForm locale={locale} t={contact} mailHint={common.opensMail} />
    </PageIntro>
  )
}
