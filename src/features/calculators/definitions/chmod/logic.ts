import { ok, type CalculatorLogic, type FieldOption } from '../../types'

const BITS = ['---', '--x', '-w-', '-wx', 'r--', 'r-x', 'rw-', 'rwx'] as const
const options: FieldOption[] = BITS.map((bits, value) => ({ value, label: `${value} · ${bits}` }))

export const chmod: CalculatorLogic = {
  slug: 'chmod',
  category: 'linux',
  glyph: 'shield',
  fields: [
    { id: 'owner', initial: 7, options },
    { id: 'group', initial: 5, options },
    { id: 'others', initial: 5, options },
  ],
  formula: ['r = 4, w = 2, x = 1', 'rwx = 4 + 2 + 1 = 7'],
  compute: ({ owner = 0, group = 0, others = 0 }) => {
    const digits = [owner, group, others]
    const worldWritable = (others & 2) === 2
    return ok([
      { id: 'command', text: `chmod ${digits.join('')} file` },
      { id: 'symbolic', text: digits.map((digit) => BITS[digit]).join('') },
      {
        id: 'check',
        message: worldWritable ? 'worldWritable' : 'fine',
        tone: worldWritable ? 'warn' : 'ok',
      },
    ])
  },
}
