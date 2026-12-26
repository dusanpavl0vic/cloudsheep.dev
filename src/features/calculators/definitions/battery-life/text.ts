import type { CalculatorText } from '../../types'

export const batteryLifeText: CalculatorText = {
  en: {
    title: 'Battery life calculator',
    short: 'How long a sleeping sensor node lasts on one charge.',
    description:
      'For devices that wake up, measure, send and go back to sleep. See the average current and how long the battery lasts.',
    fields: {
      capacity: 'Battery capacity',
      usable: 'Usable capacity',
      active: 'Active current',
      activeTime: 'Active time',
      sleep: 'Sleep current',
      period: 'Wake-up period',
    },
    results: {
      life: 'Battery life',
      average: 'Average current',
      duty: 'Time spent awake',
      sleepShare: 'Charge used while asleep',
    },
    messages: {
      activeTooLong: 'The active time is longer than the wake-up period.',
      noLoad: 'The average current is zero. Enter an active time or a sleep current.',
    },
    notes: [
      'Usable capacity covers cold, ageing and the cutoff voltage. 80% is a sensible start.',
      'Measure the sleep current of the whole board. A regulator or a power LED often uses more than the chip.',
      'For lifetimes over a year, battery self-discharge matters too and is not included here.',
    ],
  },
  sr: {
    title: 'Kalkulator trajanja baterije',
    short: 'Koliko dugo uređaj koji spava može da radi na jednom punjenju.',
    description:
      'Za uređaje koji se probude, izmere, pošalju i ponovo zaspu. Vidi prosečnu struju i trajanje baterije.',
    fields: {
      capacity: 'Kapacitet baterije',
      usable: 'Iskoristiv kapacitet',
      active: 'Struja u radu',
      activeTime: 'Vreme rada',
      sleep: 'Struja u snu',
      period: 'Period buđenja',
    },
    results: {
      life: 'Trajanje baterije',
      average: 'Prosečna struja',
      duty: 'Vreme provedeno u radu',
      sleepShare: 'Potrošeno u snu',
    },
    messages: {
      activeTooLong: 'Vreme rada je duže od perioda buđenja.',
      noLoad: 'Prosečna struja je nula. Unesi vreme rada ili struju u snu.',
    },
    notes: [
      'Iskoristiv kapacitet pokriva hladnoću, starenje i napon gašenja. Kreni od 80%.',
      'Izmeri struju u snu za celu ploču. Regulator ili LED za napajanje često troše više od čipa.',
      'Za trajanje preko godinu dana bitno je i samopražnjenje baterije, koje ovde nije uračunato.',
    ],
  },
}
