import type { CalculatorText } from '../../types'

export const ledResistorText: CalculatorText = {
  en: {
    title: 'LED resistor calculator',
    short: 'The series resistor for one or more LEDs, rounded to a value you can buy.',
    description:
      'Get the exact series resistor for your LEDs, the next standard E24 value and the power it has to handle.',
    fields: {
      supply: 'Supply voltage',
      forward: 'LED forward voltage',
      current: 'LED current',
      count: 'LEDs in series',
    },
    results: {
      standard: 'Resistor to use (E24)',
      exact: 'Exact resistance',
      actual: 'Actual current',
      power: 'Power in the resistor',
    },
    messages: {
      lowSupply: 'The supply is too low for this many LEDs in series. Raise it or use fewer LEDs.',
    },
    notes: [
      'Typical forward voltage: red about 2 V, green 2 to 3 V, blue and white about 3 V. The datasheet has the exact value.',
      'The result is rounded up to the next E24 value, so the current never goes above the one you entered.',
      'Pick a resistor rated for at least twice the calculated power.',
    ],
  },
  sr: {
    title: 'Kalkulator otpornika za LED',
    short: 'Redni otpornik za jednu ili više LED dioda, zaokružen na vrednost koja se prodaje.',
    description:
      'Izračunaj tačan redni otpornik, prvu veću standardnu E24 vrednost i snagu koju otpornik mora da izdrži.',
    fields: {
      supply: 'Napon napajanja',
      forward: 'Napon LED diode',
      current: 'Struja LED diode',
      count: 'Broj dioda u nizu',
    },
    results: {
      standard: 'Otpornik koji uzimaš (E24)',
      exact: 'Tačna otpornost',
      actual: 'Stvarna struja',
      power: 'Snaga na otporniku',
    },
    messages: {
      lowSupply: 'Napajanje je premalo za ovoliko dioda u nizu. Povećaj ga ili smanji broj dioda.',
    },
    notes: [
      'Tipičan napon: crvena oko 2 V, zelena 2 do 3 V, plava i bela oko 3 V. Tačna vrednost je u datasheet-u.',
      'Rezultat se zaokružuje na prvu veću E24 vrednost, pa struja nikad ne prelazi onu koju uneseš.',
      'Uzmi otpornik čija je snaga bar dvostruko veća od izračunate.',
    ],
  },
}
