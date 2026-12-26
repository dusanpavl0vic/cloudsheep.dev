import { describe, expect, it } from 'vitest'
import { CELL_COUNT, pickMove, spread, swapCells } from './StackGrid.utils'

const items = Array.from({ length: 37 }, (_, index) => `t${index}`)

describe('StackGrid', () => {
  it('spread postavi svaki element tačno jednom', () => {
    const cells = spread(items, CELL_COUNT)
    expect(cells).toHaveLength(CELL_COUNT)
    expect(cells.filter(Boolean).sort()).toEqual([...items].sort())
  })
  it('pickMove ide sa punog na prazno, a pomeranje ne gubi elemente', () => {
    const cells = spread(items, CELL_COUNT)
    const move = pickMove(cells, 12, () => 0.4)
    if (!move) throw new Error('nema poteza')
    expect(cells[move.from]).not.toBeNull()
    expect(cells[move.to]).toBeNull()
    const next = swapCells(cells, move)
    expect(next[move.to]).toBe(cells[move.from])
    expect(next[move.from]).toBeNull()
    expect(next.filter(Boolean)).toHaveLength(items.length)
  })
  it('pickMove bez praznog mesta ne radi ništa', () => {
    expect(pickMove(['a', 'b'], 2)).toBeNull()
  })
})
