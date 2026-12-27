import { describe, expect, it } from 'vitest'
import { isComplete, mailtoHref } from './ContactForm.utils'

describe('kontakt', () => {
  it('traži ime i poruku, a razmak ne važi', () => {
    expect(isComplete({ name: 'Ana', message: 'Zdravo' })).toBe(true)
    expect(isComplete({ name: ' ', message: 'Zdravo' })).toBe(false)
    expect(isComplete({ name: 'Ana', message: '' })).toBe(false)
  })
  it('mailto čuva naša slova, & i nove redove', () => {
    const url = new URL(mailtoHref('a@b.c', 'R&D', 'Šta\nima'))
    expect(url.searchParams.get('subject')).toBe('R&D')
    expect(url.searchParams.get('body')).toBe('Šta\r\nima')
  })
})
