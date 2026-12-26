import { fail, ok, type CalculatorLogic } from '../../types'
import { duration, si } from '../../math'

export const batteryLife: CalculatorLogic = {
  slug: 'battery-life',
  category: 'embedded',
  glyph: 'battery',
  fields: [
    { id: 'capacity', initial: 2000, unit: 'mAh', min: 0, exclusive: true },
    { id: 'usable', initial: 80, unit: '%', min: 0, max: 100, exclusive: true },
    { id: 'active', initial: 80, unit: 'mA', min: 0, exclusive: true },
    { id: 'activeTime', initial: 500, unit: 'ms', min: 0 },
    { id: 'sleep', initial: 10, unit: 'µA', min: 0 },
    { id: 'period', initial: 60, unit: 's', min: 0, exclusive: true },
  ],
  formula: ['Iavg = (Ia · ta + Is · (T − ta)) / T', 't = C · η / Iavg'],
  compute: ({ capacity = 0, usable = 100, active = 0, activeTime = 0, sleep = 0, period = 1 }) => {
    const on = activeTime / 1e3
    if (on > period) return fail('activeTooLong')
    const average = (active * on + (sleep / 1e3) * (period - on)) / period
    if (average === 0) return fail('noLoad')
    const hours = (capacity * (usable / 100)) / average
    return ok([
      { id: 'life', ...duration(hours * 3600) },
      { id: 'average', ...si(average / 1e3, 'A') },
      { id: 'duty', value: (on / period) * 100, unit: '%', digits: 2 },
      {
        id: 'sleepShare',
        value: (((sleep / 1e3) * (period - on)) / period / average) * 100,
        unit: '%',
        digits: 1,
      },
    ])
  },
}
