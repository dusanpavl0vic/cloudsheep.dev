import { describe, expect, it } from 'vitest'
import { checkStep, EMPTY_BRIEF, mailtoHref, nextCallDays } from './ContactForm.utils'

describe('kontakt', () => {
  it('svaki korak traži svoja polja', () => {
    expect(checkStep(1, EMPTY_BRIEF)).toBe('need')
    expect(checkStep(1, { ...EMPTY_BRIEF, need: 'linux' })).toBeNull()
    expect(checkStep(2, { ...EMPTY_BRIEF, stage: 'idea' })).toBe('plan')
    expect(checkStep(3, { ...EMPTY_BRIEF, name: ' ', message: 'x' })).toBe('details')
  })
  it('termini preskaču vikend', () => {
    // petak 25. 12. 2026.
    const days = nextCallDays(new Date(2026, 11, 25), 'en-GB')
    expect(days.map((day) => day.label.slice(0, 3))).toEqual(['Mon', 'Tue', 'Wed'])
  })
  it('mailto čuva naša slova, & i nove redove', () => {
    const href = mailtoHref('a@b.c', 'R&D', 'Šta\nima')
    const url = new URL(href)
    expect(url.searchParams.get('subject')).toBe('R&D')
    expect(url.searchParams.get('body')).toBe('Šta\r\nima')
  })
})
