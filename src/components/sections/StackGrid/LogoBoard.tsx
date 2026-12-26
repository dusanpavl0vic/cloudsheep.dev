'use client'

import { TechIcon } from '@/components/ui/TechIcon'
import type { TechId } from '@/content/tech'
import { cx } from '@/lib/cx'
import { styles } from './StackGrid.styles'
import { useLogoBoard } from './useLogoBoard'

export interface BoardItem {
  id: TechId
  name: string
  meta: string
}

interface LogoBoardProps {
  items: readonly BoardItem[]
  hint: string
  summary: string
}

export const LogoBoard = ({ items, hint, summary }: LogoBoardProps) => {
  const { boardRef, cells, active, setActive, moveOne } = useLogoBoard(items)

  return (
    <div className={styles.root}>
      <div ref={boardRef} className={styles.board} onPointerLeave={() => setActive(null)}>
        {/* Nevidljiv metronom: svaki krug CSS animacije pomeri jedan logo. */}
        <span className={styles.metronome} onAnimationIteration={moveOne} aria-hidden="true" />
        {cells.map((item, index) => (
          <div
            key={index}
            data-cell={index}
            onPointerEnter={() => setActive(item)}
            className={cx(styles.cell, item ? styles.full : styles.empty)}
          >
            {item && (
              <span data-logo className={styles.logo}>
                <TechIcon id={item.id} size={28} />
                <span className="sr-only">{item.name}</span>
              </span>
            )}
          </div>
        ))}
      </div>
      <div className={styles.readout} aria-hidden="true">
        <span>
          <span className="text-tx-3">$ stack --inspect</span>{' '}
          <b className={styles.readoutName}>{active?.name ?? hint}</b>
        </span>
        <span>{active?.meta ?? summary}</span>
      </div>
    </div>
  )
}
