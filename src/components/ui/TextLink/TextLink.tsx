import Link from 'next/link'
import type { ReactNode } from 'react'
import { Arrow } from '@/components/ui/Arrow'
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
      {direction === 'back' && <Arrow direction="left" className={styles.back} />}
      {children}
      {direction === 'forward' && <Arrow className={styles.forward} />}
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
