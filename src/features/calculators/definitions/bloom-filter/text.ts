import type { CalculatorText } from '../../types'

export const bloomFilterText: CalculatorText = {
  en: {
    title: 'Bloom filter calculator',
    short: 'Memory and hash count for a target false positive rate.',
    description:
      'A Bloom filter tells you that an item is definitely not in a set, using very little memory. Work out how large it has to be.',
    fields: { items: 'Number of items', rate: 'False positive rate' },
    results: {
      memory: 'Memory',
      hashes: 'Hash functions',
      bits: 'Bits in the filter',
      perItem: 'Bits per item',
    },
    notes: [
      'A “no” is always right. A “yes” can be wrong at the rate you chose, so confirm it against the real data.',
      'Size it for the number of items you will have, not the number you have now. An overfilled filter says “yes” too often.',
      'A classic Bloom filter cannot delete items. Use a counting or a cuckoo filter for that.',
    ],
  },
  sr: {
    title: 'Kalkulator Bloom filtra',
    short: 'Memorija i broj heš funkcija za željenu stopu lažno pozitivnih.',
    description:
      'Bloom filter ti uz vrlo malo memorije kaže da element sigurno nije u skupu. Izračunaj koliki mora da bude.',
    fields: { items: 'Broj elemenata', rate: 'Stopa lažno pozitivnih' },
    results: {
      memory: 'Memorija',
      hashes: 'Heš funkcije',
      bits: 'Bitova u filtru',
      perItem: 'Bitova po elementu',
    },
    notes: [
      'Odgovor „nije“ je uvek tačan. Odgovor „jeste“ može da pogreši sa stopom koju izabereš, pa ga proveri u pravim podacima.',
      'Računaj sa brojem elemenata koji ćeš imati, a ne sa trenutnim. Prepunjen filter prečesto kaže „jeste“.',
      'Iz običnog Bloom filtra se ne može brisati. Za to postoje counting i cuckoo filter.',
    ],
  },
}
