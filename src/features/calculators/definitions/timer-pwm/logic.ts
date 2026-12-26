import { fail, ok, type CalculatorLogic } from '../../types'
import { si } from '../../math'

export const timerPwm: CalculatorLogic = {
  slug: 'timer-pwm',
  category: 'embedded',
  glyph: 'clock',
  fields: [
    { id: 'clock', initial: 72, unit: 'MHz', min: 0, exclusive: true },
    { id: 'target', initial: 20000, unit: 'Hz', min: 0, exclusive: true },
    {
      id: 'width',
      initial: 16,
      options: [8, 16, 32].map((bits) => ({ value: bits, label: `${bits} bit` })),
    },
  ],
  formula: ['f = fclk / ((PSC + 1) · (ARR + 1))'],
  compute: ({ clock = 0, target = 1, width = 16 }) => {
    const hz = clock * 1e6
    const max = 2 ** width
    // Najmanji delilac daje najduži period u tikovima, a time i najfiniji duty cycle.
    const prescaler = Math.max(1, Math.ceil(hz / (target * max)))
    const ticks = Math.min(max, Math.round(hz / (prescaler * target)))
    if (ticks < 2) return fail('tooFast')
    if (prescaler > 65536) return fail('tooSlow')
    const actual = hz / (prescaler * ticks)
    return ok([
      { id: 'psc', value: prescaler - 1, digits: 0 },
      { id: 'arr', value: ticks - 1, digits: 0 },
      { id: 'actual', ...si(actual, 'Hz') },
      { id: 'error', value: (actual / target - 1) * 100, unit: '%', digits: 3 },
      { id: 'duty', value: Math.log2(ticks), unit: 'bit', digits: 1 },
    ])
  },
}
