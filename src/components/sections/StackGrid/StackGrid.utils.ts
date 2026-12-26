/** Deljivo sa 6, 8 i 12 kolona, pa je poslednji red uvek pun. */
export const CELL_COUNT = 48

export interface Move {
  from: number
  to: number
}

/**
 * Raspoređuje elemente po tabli uvek isto, da se HTML sa servera i prvi render poklope.
 * Korak 7 i 48 nemaju zajednički delilac, pa svaka ćelija dobije tačno jednu vrednost.
 */
export const spread = <T>(items: readonly T[], size: number): (T | null)[] =>
  Array.from({ length: size }, (_, index) => items[(index * 7) % size] ?? null)

/** Bira nasumičan logo i najbližu praznu ćeliju. */
export const pickMove = (
  cells: readonly unknown[],
  columns: number,
  random: () => number = Math.random,
): Move | null => {
  const full = cells.flatMap((cell, index) => (cell ? [index] : []))
  const empty = cells.flatMap((cell, index) => (cell ? [] : [index]))
  const from = full[Math.floor(random() * full.length)]
  if (from === undefined || empty.length === 0) return null
  const distance = (index: number) =>
    Math.hypot(
      (index % columns) - (from % columns),
      Math.floor(index / columns) - Math.floor(from / columns),
    )
  const to = empty.reduce((best, index) => (distance(index) < distance(best) ? index : best))
  return { from, to }
}

export const swapCells = <T>(cells: readonly (T | null)[], { from, to }: Move): (T | null)[] =>
  cells.map((cell, index) =>
    index === to ? (cells[from] ?? null) : index === from ? (cells[to] ?? null) : cell,
  )
