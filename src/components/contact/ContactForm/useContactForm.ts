import { useState } from 'react'
import { SITE } from '@/lib/site'
import { EMPTY_MESSAGE, isComplete, mailtoHref, type Message } from './ContactForm.utils'

export const useContactForm = (subject: string) => {
  const [values, setValues] = useState<Message>(EMPTY_MESSAGE)
  const [invalid, setInvalid] = useState(false)
  const [done, setDone] = useState(false)

  const text = `${values.message.trim()}\n\n${values.name.trim()}`
  const href = mailtoHref(SITE.email, subject, text)

  return {
    values,
    invalid,
    done,
    text,
    href,
    update: (patch: Partial<Message>) => {
      setValues((current) => ({ ...current, ...patch }))
      setInvalid(false)
    },
    /** Sajt ne šalje mejl, nego otvara aplikaciju posetioca sa gotovom porukom. */
    submit: () => {
      const complete = isComplete(values)
      setInvalid(!complete)
      if (!complete) return
      window.location.href = href
      setDone(true)
    },
    restart: () => {
      setValues(EMPTY_MESSAGE)
      setDone(false)
    },
  }
}
