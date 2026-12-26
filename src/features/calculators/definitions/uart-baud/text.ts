import type { CalculatorText } from '../../types'

export const uartBaudText: CalculatorText = {
  en: {
    title: 'UART baud rate calculator',
    short: 'Check whether your clock can produce a baud rate without garbage on the line.',
    description:
      'See the divider, the real baud rate and the error for a given clock, and find out whether the link will be reliable.',
    fields: { clock: 'Peripheral clock', baud: 'Baud rate', oversampling: 'Oversampling' },
    results: {
      verdict: 'Verdict',
      error: 'Error',
      actual: 'Actual baud rate',
      divider: 'Integer divider',
      ubrr: 'AVR register (UBRR)',
    },
    messages: {
      safe: 'Reliable',
      risky: 'Risky, over 2% off',
      tooFast: 'The clock is too slow for this baud rate.',
    },
    notes: [
      'Both sides drift, so keep your own error under about 2%.',
      'This is why a 16 MHz AVR struggles at 115200 baud: with 16× oversampling it is 3.5% off. Switch to 8× and it drops to 2.1%.',
      'The calculator assumes a whole-number divider. Chips with a fractional divider, such as the STM32, get closer.',
    ],
  },
  sr: {
    title: 'Kalkulator UART baud rate-a',
    short: 'Proveri da li tvoj takt može da napravi baud rate bez grešaka na liniji.',
    description:
      'Vidi delilac, stvarni baud rate i grešku za zadati takt, i saznaj da li će veza biti pouzdana.',
    fields: { clock: 'Takt periferije', baud: 'Baud rate', oversampling: 'Oversampling' },
    results: {
      verdict: 'Ocena',
      error: 'Greška',
      actual: 'Stvarni baud rate',
      divider: 'Celobrojni delilac',
      ubrr: 'AVR registar (UBRR)',
    },
    messages: {
      safe: 'Pouzdano',
      risky: 'Rizično, odstupa preko 2%',
      tooFast: 'Takt je prespor za ovaj baud rate.',
    },
    notes: [
      'Obe strane odstupaju, pa svoju grešku drži ispod oko 2%.',
      'Zato AVR na 16 MHz ima problem na 115200: sa 16× oversampling-om greši 3,5%. Sa 8× greška pada na 2,1%.',
      'Računa se sa celobrojnim deliocem. Čipovi sa razlomljenim deliocem, kao STM32, priđu bliže.',
    ],
  },
}
