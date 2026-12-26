import type { CalculatorText } from '../../types'

export const numberBaseText: CalculatorText = {
  en: {
    title: 'Hex, binary and two’s complement converter',
    short: 'See how a number looks in a register, signed and unsigned.',
    description:
      'Type a decimal number and a register width. Get the hex and binary forms, plus how the same bits read as signed and unsigned.',
    fields: { value: 'Decimal number', width: 'Register width' },
    results: {
      hex: 'Hexadecimal',
      binary: 'Binary',
      unsigned: 'Read as unsigned',
      signed: 'Read as signed',
    },
    messages: { outOfRange: 'This number does not fit in the chosen width.' },
    notes: [
      'Negative numbers are stored as two’s complement: invert every bit and add one.',
      'The same bits can mean two numbers. 0xD6 is 214 as uint8_t and −42 as int8_t.',
      'Check this first when a sensor suddenly reports 65,000 degrees instead of a few below zero.',
    ],
  },
  sr: {
    title: 'Pretvarač za heks, binarni zapis i drugi komplement',
    short: 'Vidi kako broj izgleda u registru, sa znakom i bez znaka.',
    description:
      'Unesi decimalan broj i širinu registra. Dobijaš heks i binarni zapis, i kako se isti bitovi čitaju sa znakom i bez njega.',
    fields: { value: 'Decimalan broj', width: 'Širina registra' },
    results: {
      hex: 'Heksadecimalno',
      binary: 'Binarno',
      unsigned: 'Čita se bez znaka',
      signed: 'Čita se sa znakom',
    },
    messages: { outOfRange: 'Ovaj broj ne staje u izabranu širinu.' },
    notes: [
      'Negativni brojevi se čuvaju u drugom komplementu: obrneš sve bitove i dodaš jedan.',
      'Isti bitovi mogu da znače dva broja. 0xD6 je 214 kao uint8_t, a −42 kao int8_t.',
      'Ovo prvo proveri kad senzor odjednom javi 65.000 stepeni umesto nekoliko ispod nule.',
    ],
  },
}
