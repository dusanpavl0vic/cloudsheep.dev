import { cx } from '@/lib/cx'
import { styles } from './Logo.styles'

interface LogoProps {
  tone?: 'light' | 'dark'
}

export const LogoMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 47 36" className={cx(styles.mark, className)} aria-hidden="true">
    <g transform="translate(-2.5 -2)">
      <path d="M27 6.5H37M12.5 15.5H42.5M7.5 24.5H44.5M8.5 33.5H30" className={styles.lines} />
      <path d="M37.5 33.5H43.5" className={styles.cursor} />
    </g>
  </svg>
)

export const Logo = ({ tone = 'light' }: LogoProps) => (
  <span className={cx(styles.root, styles.tone[tone])}>
    <LogoMark className={styles.size} />
    <span>
      cloudsheep<span className={styles.suffix[tone]}>.dev</span>
    </span>
  </span>
)
