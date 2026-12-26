import { fail, ok, type CalculatorLogic } from '../../types'

/** Prag iznad kog okvir od 10 bita postaje nepouzdan kad greše obe strane. */
const SAFE_ERROR_PERCENT = 2

export const uartBaud: CalculatorLogic = {
  slug: 'uart-baud',
  category: 'embedded',
  glyph: 'api',
  fields: [
    { id: 'clock', initial: 16, unit: 'MHz', min: 0, exclusive: true },
    {
      id: 'baud',
      initial: 115200,
      options: [9600, 19200, 38400, 57600, 115200, 230400, 460800, 921600].map((baud) => ({
        value: baud,
        label: String(baud),
      })),
    },
    {
      id: 'oversampling',
      initial: 16,
      options: [
        { value: 16, label: '16×' },
        { value: 8, label: '8×' },
      ],
    },
  ],
  formula: ['div = fclk / (oversampling · baud)', 'error = actual / baud − 1'],
  compute: ({ clock = 0, baud = 1, oversampling = 16 }) => {
    const divider = Math.round((clock * 1e6) / (oversampling * baud))
    if (divider < 1) return fail('tooFast')
    const actual = (clock * 1e6) / (oversampling * divider)
    const error = (actual / baud - 1) * 100
    const safe = Math.abs(error) <= SAFE_ERROR_PERCENT
    return ok([
      { id: 'verdict', message: safe ? 'safe' : 'risky', tone: safe ? 'ok' : 'warn' },
      { id: 'error', value: error, unit: '%', digits: 2 },
      { id: 'actual', value: actual, unit: 'baud', digits: 0 },
      { id: 'divider', value: divider, digits: 0 },
      { id: 'ubrr', value: divider - 1, digits: 0 },
    ])
  },
}
