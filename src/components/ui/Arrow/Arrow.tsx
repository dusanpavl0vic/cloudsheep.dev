import { cx } from '@/lib/cx'
import { styles } from './Arrow.styles'

interface ArrowProps {
  direction?: 'right' | 'left'
  size?: number
  className?: string
}

/** Strelica u stilu ostalih ikonica. Znakovi „←" i „→" iz fonta izgledaju drugačije na svakom uređaju. */
export const Arrow = ({ direction = 'right', size = 16, className }: ArrowProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    className={cx(styles.base, direction === 'left' && styles.left, className)}
    aria-hidden="true"
  >
    <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" />
  </svg>
)
