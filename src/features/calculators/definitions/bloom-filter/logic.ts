import { ok, type CalculatorLogic } from '../../types'

export const bloomFilter: CalculatorLogic = {
  slug: 'bloom-filter',
  category: 'algorithms',
  glyph: 'grid',
  fields: [
    { id: 'items', initial: 1000000, min: 1, integer: true },
    { id: 'rate', initial: 1, unit: '%', min: 0, max: 99, exclusive: true },
  ],
  formula: ['m = −n · ln(p) / (ln 2)²', 'k = (m / n) · ln 2'],
  compute: ({ items = 1, rate = 1 }) => {
    const bits = Math.ceil((-items * Math.log(rate / 100)) / Math.LN2 ** 2)
    const hashes = Math.max(1, Math.round((bits / items) * Math.LN2))
    const bytes = bits / 8
    const memory =
      bytes >= 1024 ** 2
        ? { value: bytes / 1024 ** 2, unit: 'MiB' }
        : bytes >= 1024
          ? { value: bytes / 1024, unit: 'KiB' }
          : { value: Math.ceil(bytes), unit: 'B' }
    return ok([
      { id: 'memory', ...memory },
      { id: 'hashes', value: hashes, digits: 0 },
      { id: 'bits', value: bits, digits: 0 },
      { id: 'perItem', value: bits / items, unit: 'bit', digits: 1 },
    ])
  },
}
