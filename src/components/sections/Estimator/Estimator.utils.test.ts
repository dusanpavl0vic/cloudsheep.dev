import { describe, expect, it } from 'vitest'
import { en } from '@/i18n/dictionaries/en'
import { estimate, featuresOf, PROJECT_TYPES } from './Estimator.utils'

describe('estimate', () => {
  it('osnova bez dodataka', () => expect(estimate('website', [], 'standard').weeks).toBe(3))
  it('dodaci produžavaju, manji obim skraćuje', () => {
    expect(estimate('webapp', ['accounts', 'realtime'], 'standard').weeks).toBe(10)
    expect(estimate('webapp', ['accounts', 'realtime'], 'focused').weeks).toBe(8)
  })
  it('dodatak iz drugog tipa se ne računa', () =>
    expect(estimate('algorithm', ['motors'], 'standard').weeks).toBe(3))
  it('faze daju ukupan rok', () => {
    for (const type of PROJECT_TYPES) {
      const { weeks, phases } = estimate(type, [], 'focused')
      expect(phases.reduce((sum, phase) => sum + phase.weeks, 0)).toBeCloseTo(weeks)
    }
  })
  it('svaki dodatak ima naziv', () => {
    for (const feature of PROJECT_TYPES.flatMap(featuresOf))
      expect(en.estimator.featureNames).toHaveProperty(feature)
  })
})
