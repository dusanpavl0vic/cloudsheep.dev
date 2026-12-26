import type { CalculatorText } from '../../types'

export const rcFilterText: CalculatorText = {
  en: {
    title: 'RC filter calculator',
    short: 'Cutoff frequency and time constant of a resistor and a capacitor.',
    description:
      'Find the cutoff frequency, the time constant and the settling time of a first-order RC filter.',
    fields: { r: 'Resistance', c: 'Capacitance' },
    results: {
      cutoff: 'Cutoff frequency (−3 dB)',
      tau: 'Time constant τ',
      settle: 'Settled to 99% (5τ)',
    },
    notes: [
      'The cutoff is the same for a low-pass and a high-pass filter. Only the order of R and C changes.',
      'For button debouncing, start with a time constant of around 10 ms.',
      'To smooth PWM into an analog voltage, put the cutoff well below the PWM frequency.',
    ],
  },
  sr: {
    title: 'Kalkulator RC filtra',
    short: 'Granična frekvencija i vremenska konstanta otpornika i kondenzatora.',
    description:
      'Izračunaj graničnu frekvenciju, vremensku konstantu i vreme smirivanja RC filtra prvog reda.',
    fields: { r: 'Otpornost', c: 'Kapacitivnost' },
    results: {
      cutoff: 'Granična frekvencija (−3 dB)',
      tau: 'Vremenska konstanta τ',
      settle: 'Smiren na 99% (5τ)',
    },
    notes: [
      'Granična frekvencija je ista za niskopropusni i visokopropusni filtar. Menja se samo redosled R i C.',
      'Za uklanjanje treperenja tastera kreni od vremenske konstante oko 10 ms.',
      'Ako PWM pretvaraš u analogni napon, granična frekvencija treba da bude dosta ispod PWM frekvencije.',
    ],
  },
}
