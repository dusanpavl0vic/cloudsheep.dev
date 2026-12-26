import { ok, type CalculatorLogic } from '../../types'
import { si } from '../../math'

export const rcFilter: CalculatorLogic = {
  slug: 'rc-filter',
  category: 'electronics',
  glyph: 'wave',
  fields: [
    { id: 'r', initial: 10, unit: 'kΩ', min: 0, exclusive: true },
    { id: 'c', initial: 100, unit: 'nF', min: 0, exclusive: true },
  ],
  formula: ['fc = 1 / (2π · R · C)', 'τ = R · C'],
  compute: ({ r = 0, c = 0 }) => {
    const tau = r * 1e3 * (c * 1e-9)
    return ok([
      { id: 'cutoff', ...si(1 / (2 * Math.PI * tau), 'Hz') },
      { id: 'tau', ...si(tau, 's') },
      { id: 'settle', ...si(5 * tau, 's') },
    ])
  },
}
