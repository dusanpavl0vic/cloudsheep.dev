import type { CalculatorText } from '../../types'

export const adcResolutionText: CalculatorText = {
  en: {
    title: 'ADC resolution calculator',
    short: 'Turn a raw ADC reading into a voltage and see the smallest step.',
    description:
      'Convert the number your microcontroller reads into volts, and see how small a change the converter can detect.',
    fields: { vref: 'Reference voltage', bits: 'Resolution', raw: 'Raw reading' },
    results: {
      voltage: 'Measured voltage',
      lsb: 'Smallest step (1 LSB)',
      steps: 'Number of steps',
      percent: 'Share of full range',
    },
    messages: {
      rawTooBig:
        'The reading is larger than this resolution allows. Check the bits or the reading.',
    },
    notes: [
      'An Arduino Uno has a 10-bit ADC. STM32 parts and the ESP32 usually have 12 bits.',
      'Noise often hides the last bits. Averaging several readings helps more than a higher nominal resolution.',
      'The result is only as accurate as the reference voltage, so measure it if precision matters.',
    ],
  },
  sr: {
    title: 'Kalkulator ADC rezolucije',
    short: 'Pretvori sirovo ADC očitavanje u napon i vidi najmanji korak.',
    description:
      'Pretvori broj koji mikrokontroler očita u volte i vidi koliko malu promenu pretvarač može da primeti.',
    fields: { vref: 'Referentni napon', bits: 'Rezolucija', raw: 'Sirovo očitavanje' },
    results: {
      voltage: 'Izmereni napon',
      lsb: 'Najmanji korak (1 LSB)',
      steps: 'Broj koraka',
      percent: 'Udeo punog opsega',
    },
    messages: {
      rawTooBig:
        'Očitavanje je veće nego što rezolucija dozvoljava. Proveri broj bitova ili očitavanje.',
    },
    notes: [
      'Arduino Uno ima ADC od 10 bita. STM32 i ESP32 obično imaju 12 bita.',
      'Šum često sakrije poslednje bitove. Prosek više očitavanja pomaže više od veće nominalne rezolucije.',
      'Rezultat je tačan onoliko koliko i referentni napon, pa ga izmeri ako je preciznost bitna.',
    ],
  },
}
