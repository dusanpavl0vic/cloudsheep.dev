import type { ReactNode } from 'react'
import { cx } from '@/lib/cx'
import { styles } from './Section.styles'

interface SectionProps {
  children: ReactNode
  id?: string
  /** `band` je tamna traka preko cele širine, `page` prvi blok stranice. */
  variant?: keyof typeof styles.variant
  labelledBy?: string
}

/** Jedini izvor razmaka između sekcija i širine sadržaja. */
export const Section = ({ children, id, variant = 'default', labelledBy }: SectionProps) => (
  <section id={id} aria-labelledby={labelledBy} className={styles.variant[variant]}>
    <div className="page-container">{children}</div>
  </section>
)

interface TwoToneProps {
  parts: readonly string[]
  tone?: 'light' | 'dark'
}

/** Dvotonski naslov: prvi deo pun, drugi prigušen. */
export const TwoTone = ({ parts, tone = 'light' }: TwoToneProps) => (
  <>
    {parts[0]} <span className={styles.second[tone]}>{parts[1]}</span>
  </>
)

interface HeadingProps extends TwoToneProps {
  eyebrow?: string
  text?: string
  id?: string
  as?: 'h1' | 'h2'
  aside?: ReactNode
}

export const Heading = ({
  eyebrow,
  parts,
  text,
  id,
  as: Tag = 'h2',
  tone = 'light',
  aside,
}: HeadingProps) => (
  <div className={cx(styles.heading, Tag === 'h2' && 'reveal')}>
    <div className={styles.headingMain}>
      {eyebrow && <p className={cx('text-eyebrow', styles.eyebrow[tone])}>{eyebrow}</p>}
      <Tag id={id} className={cx(Tag === 'h1' ? 'text-h1' : 'text-h2', styles.title[tone])}>
        <TwoTone parts={parts} tone={tone} />
      </Tag>
      {text && <p className={cx('text-lead', styles.text[tone])}>{text}</p>}
    </div>
    {aside}
  </div>
)
