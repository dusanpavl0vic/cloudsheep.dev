import { describe, expect, it } from 'vitest'
import { formatResult } from './formatResult'

const context = { locale: 'en', units: { years: 'years' }, messages: { never: 'Never' } } as const

describe('formatResult', () => {
  it('četiri značajne cifre i jedinica', () => {
    expect(formatResult({ id: 'a', value: 3.33333, unit: 'V' }, context)).toBe('3.333\u00a0V')
  })
  it('srpski koristi zarez', () => {
    expect(formatResult({ id: 'a', value: 3.33333, unit: 'V' }, { ...context, locale: 'sr' })).toBe(
      '3,333\u00a0V',
    )
  })
  it('velike vrednosti nemaju separator hiljada', () => {
    expect(formatResult({ id: 'a', value: 3599, digits: 0 }, { ...context, locale: 'sr' })).toBe(
      '3599',
    )
  })
  it('nema „−0”', () => {
    expect(formatResult({ id: 'a', value: -0.0001, digits: 2 }, context)).toBe('0')
  })
  it('poruka se prevodi, tekst ostaje', () => {
    expect(formatResult({ id: 'a', message: 'never' }, context)).toBe('Never')
    expect(formatResult({ id: 'a', text: '0xD6' }, context)).toBe('0xD6')
  })
})
