import { describe, expect, it } from 'vitest'
import { LOCALES } from '@/i18n/config'
import { duration, nextE24, si } from './math'
import { CALCULATORS, getCalculator } from './registry'
import { getCalculatorCopy } from './texts'
import type { Result, Values } from './types'
import { findInvalidField } from './validate'

const defaults = (slug: string): Values =>
  Object.fromEntries((getCalculator(slug)?.fields ?? []).map((field) => [field.id, field.initial]))

const run = (slug: string, values: Values = {}) => {
  const outcome = getCalculator(slug)?.compute({ ...defaults(slug), ...values })
  if (!outcome?.ok) throw new Error(outcome ? outcome.error : `nema ${slug}`)
  return Object.fromEntries(outcome.results.map((result) => [result.id, result])) as Record<
    string,
    Result
  >
}
const failure = (slug: string, values: Values) => {
  const outcome = getCalculator(slug)?.compute({ ...defaults(slug), ...values })
  return outcome && !outcome.ok ? outcome.error : null
}
const num = (result: Result | undefined) => (result && 'value' in result ? result.value : NaN)
const unit = (result: Result | undefined) => (result && 'value' in result ? result.unit : undefined)
const text = (result: Result | undefined) => (result && 'text' in result ? result.text : undefined)
const message = (result: Result | undefined) =>
  result && 'message' in result ? result.message : undefined

describe('math', () => {
  it('nextE24 ide na prvu veću standardnu vrednost', () => {
    expect(nextE24(300)).toBe(300)
    expect(nextE24(301)).toBe(330)
    expect(nextE24(9200)).toBe(10000)
    expect(nextE24(0.95)).toBe(1)
  })
  it('si bira prefiks', () => {
    expect(si(0.0047, 'A')).toEqual({ value: 4.7, unit: 'mA' })
    expect(si(1000, 'Ω')).toEqual({ value: 1, unit: 'kΩ' })
    expect(si(0, 'V')).toEqual({ value: 0, unit: 'V' })
  })
  it('duration bira jedinicu', () => {
    expect(duration(90)).toEqual({ value: 1.5, unit: 'min' })
    expect(duration(86_400 * 2)).toEqual({ value: 2, unit: 'days' })
    expect(duration(0.001).unit).toBe('ms')
  })
})

describe('registar', () => {
  it('slugovi su jedinstveni', () => {
    expect(new Set(CALCULATORS.map((c) => c.slug)).size).toBe(CALCULATORS.length)
  })

  it.each(CALCULATORS.map((c) => [c.slug, c] as const))(
    '%s: početne vrednosti rade i sve je prevedeno',
    (slug, c) => {
      expect(findInvalidField(c.fields, defaults(slug))).toBeNull()
      const outcome = c.compute(defaults(slug))
      expect(outcome.ok).toBe(true)
      if (!outcome.ok) return
      for (const locale of LOCALES) {
        const copy = getCalculatorCopy(slug, locale)
        expect(Object.keys(copy.fields).sort()).toEqual(c.fields.map((f) => f.id).sort())
        expect(Object.keys(copy.results).sort()).toEqual(outcome.results.map((r) => r.id).sort())
      }
      const [en, sr] = LOCALES.map((l) =>
        Object.keys(getCalculatorCopy(slug, l).messages ?? {}).sort(),
      )
      expect(en).toEqual(sr)
    },
  )
})

describe('validacija', () => {
  const fields = getCalculator('led-resistor')?.fields ?? []
  it('odbija prazno, nulu i decimalan broj gde ne sme', () => {
    const base = defaults('led-resistor')
    expect(findInvalidField(fields, { ...base, supply: NaN })).toBe('supply')
    expect(findInvalidField(fields, { ...base, current: 0 })).toBe('current')
    expect(findInvalidField(fields, { ...base, count: 1.5 })).toBe('count')
  })
})

describe('elektronika', () => {
  it('razdelnik: 5 V, 10k/20k → 3,33 V; opterećenje obara izlaz', () => {
    expect(num(run('voltage-divider').vout)).toBeCloseTo(3.3333, 3)
    // 20k ∥ 20k = 10k → polovina napona
    expect(num(run('voltage-divider', { load: 20 }).vout)).toBeCloseTo(2.5, 6)
  })
  it('LED: 5 V, 2 V, 10 mA → 300 Ω; premalo napajanje je greška', () => {
    expect(num(run('led-resistor').exact)).toBeCloseTo(300, 6)
    expect(num(run('led-resistor').standard)).toBe(300)
    expect(num(run('led-resistor', { current: 20 }).standard)).toBe(150)
    expect(failure('led-resistor', { count: 3 })).toBe('lowSupply')
  })
  it('RC: 10k i 100 nF → 159 Hz, τ = 1 ms', () => {
    const r = run('rc-filter')
    expect(num(r.cutoff)).toBeCloseTo(159.155, 2)
    expect([num(r.tau), unit(r.tau)]).toEqual([expect.closeTo(1, 9), 'ms'])
  })
})

describe('mikrokontroleri', () => {
  it('ADC: pola opsega od 3,3 V na 12 bita je 1,65 V', () => {
    expect(num(run('adc-resolution').voltage)).toBeCloseTo(1.65, 9)
    expect(failure('adc-resolution', { raw: 4096 })).toBe('rawTooBig')
  })
  it('tajmer: 72 MHz → 20 kHz je PSC 0, ARR 3599; 50 Hz staje u 16 bita', () => {
    const fast = run('timer-pwm')
    expect([num(fast.psc), num(fast.arr), num(fast.error)]).toEqual([0, 3599, 0])
    const servo = run('timer-pwm', { target: 50 })
    expect(num(servo.arr)).toBeLessThan(65536)
    expect(Math.abs(num(servo.error))).toBeLessThan(0.01)
    expect(failure('timer-pwm', { target: 60e6 })).toBe('tooFast')
  })
  it('UART: AVR na 16 MHz i 115200 — vrednosti iz datasheet-a (−3,5% i 2,1%)', () => {
    const x16 = run('uart-baud')
    expect(num(x16.ubrr)).toBe(8)
    expect(num(x16.error)).toBeCloseTo(-3.55, 1)
    expect(message(x16.verdict)).toBe('risky')
    const x8 = run('uart-baud', { oversampling: 8 })
    expect(num(x8.ubrr)).toBe(16)
    expect(num(x8.error)).toBeCloseTo(2.12, 1)
    expect(message(run('uart-baud', { baud: 9600 }).verdict)).toBe('safe')
  })
  it('baterija: stalno uključen uređaj traje kapacitet / struja', () => {
    const always = run('battery-life', {
      capacity: 1000,
      usable: 100,
      active: 100,
      activeTime: 1000,
      period: 1,
    })
    expect([num(always.life), unit(always.life)]).toEqual([expect.closeTo(10, 9), 'h'])
    expect(failure('battery-life', { activeTime: 61_000 })).toBe('activeTooLong')
    expect(failure('battery-life', { activeTime: 0, sleep: 0 })).toBe('noLoad')
  })
  it('drugi komplement: −42 je 0xD6', () => {
    const r = run('number-base')
    expect([text(r.hex), text(r.binary), text(r.unsigned), text(r.signed)]).toEqual([
      '0xD6',
      '1101 0110',
      '214',
      '-42',
    ])
    expect(text(run('number-base', { value: 0xffffffff, width: 32 }).signed)).toBe('-1')
    expect(failure('number-base', { value: 256 })).toBe('outOfRange')
  })
})

describe('robotika', () => {
  it('okretanje u mestu: točkovi imaju suprotan smer', () => {
    const spin = run('differential-drive', { linear: 0 })
    expect(num(spin.left)).toBeCloseTo(-num(spin.right), 9)
    expect(num(spin.turn)).toBe(0)
  })
  it('pravo: isti točkovi; 0,5 m/s sa r = 33 mm je 144,7 rpm', () => {
    const straight = run('differential-drive', { angular: 0 })
    expect(num(straight.left)).toBeCloseTo(144.69, 1)
    expect(num(straight.left)).toBe(num(straight.right))
    expect(message(straight.turn)).toBe('straight')
  })
})

describe('linux i algoritmi', () => {
  it('chmod', () => {
    expect(text(run('chmod').command)).toBe('chmod 755 file')
    expect(text(run('chmod', { owner: 6, group: 4, others: 0 }).symbolic)).toBe('rw-r-----')
    expect(message(run('chmod', { others: 6 }).check)).toBe('worldWritable')
  })
  it('složenost: 10⁵ elemenata, 10⁸ op/s → O(n²) traje 100 s', () => {
    const r = run('complexity')
    expect([num(r.quadratic), unit(r.quadratic)]).toEqual([expect.closeTo(100 / 60, 9), 'min'])
    expect(message(r.exponential)).toBe('never')
  })
  it('Bloom: 1% → oko 9,6 bita po elementu i 7 heš funkcija', () => {
    const r = run('bloom-filter')
    expect(num(r.perItem)).toBeCloseTo(9.585, 2)
    expect(num(r.hashes)).toBe(7)
    expect(unit(r.memory)).toBe('MiB')
  })
})
