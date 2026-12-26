import type { CalculatorText } from '../../types'

export const voltageDividerText: CalculatorText = {
  en: {
    title: 'Voltage divider calculator',
    short: 'Output voltage, current and power of two resistors, with an optional load.',
    description:
      'Work out what a two-resistor divider really puts out, including the drop caused by the load you connect to it.',
    fields: { vin: 'Input voltage', r1: 'R1 (top)', r2: 'R2 (bottom)', load: 'Load (0 = none)' },
    results: { vout: 'Output voltage', current: 'Current through R1', power: 'Total power' },
    notes: [
      'The defaults bring a 5 V signal down to 3.33 V, the usual way to read a 5 V sensor on a 3.3 V pin.',
      'A load sits in parallel with R2 and pulls the output down. Keep the load at least ten times larger than R2.',
      'A divider is for signals, not for power. To supply a circuit, use a regulator.',
    ],
  },
  sr: {
    title: 'Kalkulator razdelnika napona',
    short: 'Izlazni napon, struja i snaga dva otpornika, sa opcionim opterećenjem.',
    description:
      'Izračunaj koliki napon razdelnik stvarno daje, uključujući pad koji pravi opterećenje na izlazu.',
    fields: {
      vin: 'Ulazni napon',
      r1: 'R1 (gornji)',
      r2: 'R2 (donji)',
      load: 'Opterećenje (0 = nema)',
    },
    results: { vout: 'Izlazni napon', current: 'Struja kroz R1', power: 'Ukupna snaga' },
    notes: [
      'Početne vrednosti spuštaju 5 V na 3,33 V. Tako se obično čita senzor od 5 V na pinu od 3,3 V.',
      'Opterećenje je paralelno sa R2 i obara izlaz. Neka bude bar deset puta veće od R2.',
      'Razdelnik je za signale, ne za napajanje. Za napajanje kola koristi regulator.',
    ],
  },
}
