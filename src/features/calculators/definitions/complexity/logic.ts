import { ok, type CalculatorLogic, type Result } from '../../types'
import { duration } from '../../math'

/** Posle ovoliko sekundi (starost svemira) broj više ništa ne znači. */
const AGE_OF_UNIVERSE = 4.35e17

const GROWTH: readonly [id: string, operations: (n: number) => number][] = [
  ['log', (n) => Math.max(1, Math.log2(n))],
  ['linear', (n) => n],
  ['linearithmic', (n) => n * Math.max(1, Math.log2(n))],
  ['quadratic', (n) => n ** 2],
  ['cubic', (n) => n ** 3],
  ['exponential', (n) => 2 ** n],
]

export const complexity: CalculatorLogic = {
  slug: 'complexity',
  category: 'algorithms',
  glyph: 'growth',
  fields: [
    { id: 'n', initial: 100000, min: 1, integer: true },
    { id: 'speed', initial: 100, unit: 'M op/s', min: 0, exclusive: true },
  ],
  formula: ['t = f(n) / speed'],
  compute: ({ n = 1, speed = 1 }) =>
    ok(
      GROWTH.map(([id, operations]): Result => {
        const seconds = operations(n) / (speed * 1e6)
        return seconds > AGE_OF_UNIVERSE
          ? { id, message: 'never', tone: 'warn' }
          : { id, ...duration(seconds) }
      }),
    ),
}
