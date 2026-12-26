import { fail, ok, type CalculatorLogic } from '../../types'
import { nextE24, si } from '../../math'

export const ledResistor: CalculatorLogic = {
  slug: 'led-resistor',
  category: 'electronics',
  glyph: 'led',
  fields: [
    { id: 'supply', initial: 5, unit: 'V', min: 0, exclusive: true },
    { id: 'forward', initial: 2, unit: 'V', min: 0, exclusive: true },
    { id: 'current', initial: 10, unit: 'mA', min: 0, exclusive: true },
    { id: 'count', initial: 1, min: 1, max: 100, integer: true },
  ],
  formula: ['R = (Vs − n · Vf) / I', 'P = I² · R'],
  compute: ({ supply = 0, forward = 0, current = 0, count = 1 }) => {
    const drop = supply - count * forward
    if (drop <= 0) return fail('lowSupply')
    const exact = drop / (current / 1e3)
    const standard = nextE24(exact)
    const actual = drop / standard
    return ok([
      { id: 'standard', ...si(standard, 'Ω') },
      { id: 'exact', ...si(exact, 'Ω') },
      { id: 'actual', ...si(actual, 'A') },
      { id: 'power', ...si(actual * drop, 'W') },
    ])
  },
}
