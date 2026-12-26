import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import type { BoardItem } from './LogoBoard'
import { CELL_COUNT, pickMove, spread, swapCells } from './StackGrid.utils'

const GLIDE_MS = 1200

/**
 * Tabla sa logotipima. Pomeranje je FLIP tehnika: izmeri staro mesto, promeni stanje, pa
 * animiraj od starog do novog. Pokreće ga CSS animacija, pa nema tajmera ni `useEffect`-a.
 */
export const useLogoBoard = (items: readonly BoardItem[]) => {
  const boardRef = useRef<HTMLDivElement>(null)
  const [cells, setCells] = useState(() => spread(items, CELL_COUNT))
  const [active, setActive] = useState<BoardItem | null>(null)

  const moveOne = () => {
    const board = boardRef.current
    if (!board || document.hidden) return
    const columns = getComputedStyle(board).gridTemplateColumns.split(' ').length
    const move = pickMove(cells, columns)
    if (!move) return

    const cellAt = (index: number) => board.querySelector<HTMLElement>(`[data-cell="${index}"]`)
    const from = cellAt(move.from)?.getBoundingClientRect()
    flushSync(() => setCells(swapCells(cells, move)))
    const target = cellAt(move.to)
    const to = target?.getBoundingClientRect()
    if (!from || !to) return

    const x = from.left - to.left
    const y = from.top - to.top
    target
      ?.querySelector('[data-logo]')
      ?.animate(
        [
          { transform: `translate(${x}px, ${y}px)` },
          { transform: `translate(${x / 2}px, ${y / 2 - 10}px) scale(1.25)`, offset: 0.5 },
          { transform: 'none' },
        ],
        { duration: GLIDE_MS, easing: 'cubic-bezier(.65,0,.35,1)' },
      )
  }

  return { boardRef, cells, active, setActive, moveOne }
}
