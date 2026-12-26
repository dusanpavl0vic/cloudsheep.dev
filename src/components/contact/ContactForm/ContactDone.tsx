import { useState } from 'react'
import { Button, ButtonLink } from '@/components/ui/Button'
import type { Dictionary } from '@/i18n'
import { styles } from './ContactForm.styles'

interface ContactDoneProps {
  t: Dictionary['contact']
  name: string
  text: string
  href: string
  onRestart: () => void
}

/** Ne tvrdi da je mejl poslat, jer sajt to ne može da zna: šalje ga aplikacija korisnika. */
export const ContactDone = ({ t, name, text, href, onRestart }: ContactDoneProps) => {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      // Bez dozvole za clipboard tekst ostaje vidljiv ispod, pa može ručno da se kopira.
      setCopied(false)
    }
  }
  return (
    <div className={styles.done} role="status">
      <h2 className={styles.doneTitle}>
        {t.doneTitle.replace('{name}', name.trim().split(' ')[0] ?? '')}
      </h2>
      <p className="text-[17px]">{t.doneText}</p>
      <pre className={styles.preview}>{text}</pre>
      <div className={styles.doneActions}>
        <Button onClick={() => void copy()}>{copied ? t.copied : t.copy}</Button>
        <ButtonLink href={href} variant="secondary">
          {t.openAgain}
        </ButtonLink>
        <button type="button" onClick={onRestart} className={styles.restart}>
          {t.restart}
        </button>
      </div>
    </div>
  )
}
