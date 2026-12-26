import type { CalculatorText } from '../../types'

export const complexityText: CalculatorText = {
  en: {
    title: 'Algorithm running time calculator',
    short: 'What O(n log n) and O(n²) mean in seconds for your input size.',
    description:
      'Enter how much data you have and how fast the machine is. See how long each complexity class takes, from logarithmic to exponential.',
    fields: { n: 'Input size (n)', speed: 'Simple operations' },
    results: {
      log: 'O(log n)',
      linear: 'O(n)',
      linearithmic: 'O(n log n)',
      quadratic: 'O(n²)',
      cubic: 'O(n³)',
      exponential: 'O(2ⁿ)',
    },
    messages: { never: 'Longer than the age of the universe' },
    notes: [
      '100 million simple operations per second is a careful estimate for compiled code on one core.',
      'Big-O hides constants. For a few dozen items, a simple O(n²) sort can beat a clever one.',
      'Memory access often costs more than the arithmetic, so an array can beat a linked list of the same complexity.',
    ],
  },
  sr: {
    title: 'Kalkulator vremena izvršavanja algoritma',
    short: 'Šta O(n log n) i O(n²) znače u sekundama za tvoju količinu podataka.',
    description:
      'Unesi količinu podataka i brzinu mašine. Vidi koliko traje svaka klasa složenosti, od logaritamske do eksponencijalne.',
    fields: { n: 'Veličina ulaza (n)', speed: 'Proste operacije' },
    results: {
      log: 'O(log n)',
      linear: 'O(n)',
      linearithmic: 'O(n log n)',
      quadratic: 'O(n²)',
      cubic: 'O(n³)',
      exponential: 'O(2ⁿ)',
    },
    messages: { never: 'Duže od starosti svemira' },
    notes: [
      '100 miliona prostih operacija u sekundi je oprezna procena za kompajliran kod na jednom jezgru.',
      'Veliko O krije konstante. Za nekoliko desetina elemenata običan O(n²) sort može da pobedi pametniji.',
      'Pristup memoriji često košta više od računanja, pa niz može da pobedi povezanu listu iste složenosti.',
    ],
  },
}
