import { fail, ok, type CalculatorLogic } from '../../types'
import { si } from '../../math'

export const adcResolution: CalculatorLogic = {
  slug: 'adc-resolution',
  category: 'embedded',
  glyph: 'status',
  fields: [
    { id: 'vref', initial: 3.3, unit: 'V', min: 0, exclusive: true },
    {
      id: 'bits',
      initial: 12,
      options: [8, 10, 12, 14, 16, 24].map((bits) => ({ value: bits, label: `${bits} bit` })),
    },
    { id: 'raw', initial: 2048, min: 0, integer: true },
  ],
  formula: ['LSB = Vref / 2ⁿ', 'V = raw · LSB'],
  compute: ({ vref = 0, bits = 12, raw = 0 }) => {
    const steps = 2 ** bits
    if (raw >= steps) return fail('rawTooBig')
    const lsb = vref / steps
    return ok([
      { id: 'voltage', ...si(raw * lsb, 'V') },
      { id: 'lsb', ...si(lsb, 'V') },
      { id: 'steps', value: steps, digits: 0 },
      { id: 'percent', value: (raw / steps) * 100, unit: '%' },
    ])
  },
}
