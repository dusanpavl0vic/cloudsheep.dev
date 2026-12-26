import { fail, ok, type CalculatorLogic } from '../../types'

const group = (digits: string, size: number): string =>
  digits.replace(new RegExp(`\\B(?=(.{${size}})+$)`, 'g'), ' ')

export const numberBase: CalculatorLogic = {
  slug: 'number-base',
  category: 'embedded',
  glyph: 'chip',
  fields: [
    { id: 'value', initial: -42, integer: true },
    {
      id: 'width',
      initial: 8,
      options: [8, 16, 32].map((bits) => ({ value: bits, label: `${bits} bit` })),
    },
  ],
  formula: ['x < 0  →  2ⁿ + x'],
  compute: ({ value = 0, width = 8 }) => {
    const size = 2 ** width
    if (value < -size / 2 || value >= size) return fail('outOfRange')
    const unsigned = value < 0 ? size + value : value
    const signed = unsigned >= size / 2 ? unsigned - size : unsigned
    return ok([
      {
        id: 'hex',
        text: `0x${unsigned
          .toString(16)
          .toUpperCase()
          .padStart(width / 4, '0')}`,
      },
      { id: 'binary', text: group(unsigned.toString(2).padStart(width, '0'), 4) },
      { id: 'unsigned', text: String(unsigned) },
      { id: 'signed', text: String(signed) },
    ])
  },
}
