import type { CalculatorText } from '../../types'

export const timerPwmText: CalculatorText = {
  en: {
    title: 'Timer and PWM calculator',
    short: 'Prescaler and auto-reload values for the frequency you need.',
    description:
      'Enter the timer clock and the frequency you want. You get the PSC and ARR registers, the real frequency and the duty cycle resolution.',
    fields: { clock: 'Timer clock', target: 'Target frequency', width: 'Counter width' },
    results: {
      psc: 'Prescaler (PSC)',
      arr: 'Auto-reload (ARR)',
      actual: 'Actual frequency',
      error: 'Error',
      duty: 'Duty cycle resolution',
    },
    messages: {
      tooFast: 'The timer clock is too slow for this frequency.',
      tooSlow: 'The frequency is too low for a 16-bit prescaler. Use a wider counter.',
    },
    notes: [
      'The registers follow the STM32 convention: the hardware adds one to both PSC and ARR.',
      'Motors usually run at 20 kHz, above what people can hear. Hobby servos expect 50 Hz.',
      'The smallest prescaler that fits is chosen, because it gives the finest duty cycle steps.',
    ],
  },
  sr: {
    title: 'Kalkulator tajmera i PWM-a',
    short: 'Vrednosti preskalera i auto-reload registra za željenu frekvenciju.',
    description:
      'Unesi takt tajmera i željenu frekvenciju. Dobijaš registre PSC i ARR, stvarnu frekvenciju i rezoluciju duty cycle-a.',
    fields: { clock: 'Takt tajmera', target: 'Željena frekvencija', width: 'Širina brojača' },
    results: {
      psc: 'Preskaler (PSC)',
      arr: 'Auto-reload (ARR)',
      actual: 'Stvarna frekvencija',
      error: 'Greška',
      duty: 'Rezolucija duty cycle-a',
    },
    messages: {
      tooFast: 'Takt tajmera je prespor za ovu frekvenciju.',
      tooSlow: 'Frekvencija je preniska za preskaler od 16 bita. Uzmi širi brojač.',
    },
    notes: [
      'Registri prate STM32 konvenciju: hardver dodaje jedan i na PSC i na ARR.',
      'Motori obično rade na 20 kHz, iznad onoga što ljudi čuju. Modelarski servo očekuje 50 Hz.',
      'Bira se najmanji preskaler koji odgovara, jer daje najfinije korake duty cycle-a.',
    ],
  },
}
