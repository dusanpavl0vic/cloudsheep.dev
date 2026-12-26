import type { ReactNode } from 'react'
import { styles } from './Tag.styles'

export const Tag = ({ children }: { children: ReactNode }) => (
  <span className={styles.tag}>{children}</span>
)

export const StatusDot = ({ tone = 'light' }: { tone?: 'light' | 'dark' }) => (
  <span className={styles.dot[tone]} aria-hidden="true" />
)
