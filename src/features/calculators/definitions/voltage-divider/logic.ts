import { ok, type CalculatorLogic } from '../../types'
import { si } from '../../math'

export const voltageDivider: CalculatorLogic = {
  slug: 'voltage-divider',
  category: 'electronics',
  glyph: 'divider',
  fields: [
    { id: 'vin', initial: 5, unit: 'V', min: 0, exclusive: true },
    { id: 'r1', initial: 10, unit: 'kΩ', min: 0, exclusive: true },
    { id: 'r2', initial: 20, unit: 'kΩ', min: 0, exclusive: true },
    { id: 'load', initial: 0, unit: 'kΩ', min: 0 },
  ],
  formula: ['Vout = Vin · R2 / (R1 + R2)', 'I = Vin / (R1 + R2)'],
  compute: ({ vin = 0, r1 = 0, r2 = 0, load = 0 }) => {
    const bottom = load > 0 ? (r2 * load) / (r2 + load) : r2
    const current = vin / ((r1 + bottom) * 1e3)
    return ok([
      { id: 'vout', ...si(current * bottom * 1e3, 'V') },
      { id: 'current', ...si(current, 'A') },
      { id: 'power', ...si(vin * current, 'W') },
    ])
  },
}
