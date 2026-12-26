'use client'

import type { PointerEvent } from 'react'
import { cx } from '@/lib/cx'
import { styles } from './Wordmark.styles'

/** Pomera svetlo na mesto pokazivača; položaj čita CSS maska. */
const followPointer = (event: PointerEvent<HTMLDivElement>) => {
  const box = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--x', `${event.clientX - box.left}px`)
  event.currentTarget.style.setProperty('--y', `${event.clientY - box.top}px`)
}

export const Wordmark = () => (
  <div className={styles.root} onPointerMove={followPointer} aria-hidden="true">
    <div className={styles.text}>
      <span className={styles.striped}>cloudsheep</span>
      <span className={styles.stripedAccent}>.dev</span>
    </div>
    <div className={cx(styles.text, styles.spot)}>
      cloudsheep<span className="text-sky">.dev</span>
    </div>
  </div>
)
