import Link from 'next/link'
import type { ReactNode } from 'react'
import { cx } from '@/lib/cx'
import { styles } from './TextLink.styles'

interface TextLinkProps {
  href: string
  children: ReactNode
  tone?: keyof typeof styles.tone
  direction?: 'forward' | 'back'
}

export const TextLink = ({
  href,
  children,
  tone = 'light',
  direction = 'forward',
}: TextLinkProps) => {
  const className = cx(styles.base, styles.tone[tone])
  const content = (
    <>
      {direction === 'back' && (
        <span className={styles.back} aria-hidden="true">
          ←
        </span>
      )}
      {children}
      {direction === 'forward' && (
        <span className={styles.forward} aria-hidden="true">
          →
        </span>
      )}
    </>
  )
  return /^(https?:|mailto:)/.test(href) ? (
    <a href={href} className={className}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  )
}
