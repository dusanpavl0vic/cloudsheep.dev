'use client'

import type { SubmitEvent } from 'react'
import { Button } from '@/components/ui/Button'
import type { Dictionary } from '@/i18n'
import { SITE } from '@/lib/site'
import { styles } from './ContactForm.styles'
import { ContactDone } from './ContactDone'
import { useContactForm } from './useContactForm'

interface ContactFormProps {
  t: Dictionary['contact']
  mailHint: string
}

export const ContactForm = ({ t, mailHint }: ContactFormProps) => {
  const { values, invalid, done, text, href, update, submit, restart } = useContactForm(t.subject)
  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    submit()
  }

  return (
    <div className={styles.root}>
      <div className={styles.card}>
        {done ? (
          <ContactDone t={t} name={values.name} text={text} href={href} onRestart={restart} />
        ) : (
          <form onSubmit={onSubmit} noValidate className={styles.fields}>
            <label className={styles.label}>
              {t.name}
              <input
                name="name"
                autoComplete="name"
                value={values.name}
                onChange={(event) => update({ name: event.target.value })}
                className="field-control font-normal"
              />
            </label>
            <label className={styles.label}>
              {t.message}
              <textarea
                name="message"
                rows={8}
                value={values.message}
                onChange={(event) => update({ message: event.target.value })}
                className="field-control resize-y py-3 font-normal"
              />
            </label>
            <p role="alert" className={styles.error}>
              {invalid && t.error}
            </p>
            <div className={styles.actions}>
              <span className={styles.hint}>{mailHint}</span>
              <Button type="submit">{t.send}</Button>
            </div>
          </form>
        )}
      </div>

      <aside className={styles.direct}>
        <p className="font-semibold text-white">{t.prefer}</p>
        <a href={`mailto:${SITE.email}`} className={styles.directLink}>
          {SITE.email}
        </a>
        <a href={SITE.github} className={styles.directLink}>
          GitHub
        </a>
        <a href={SITE.linkedin} className={styles.directLink}>
          LinkedIn
        </a>
      </aside>
    </div>
  )
}
