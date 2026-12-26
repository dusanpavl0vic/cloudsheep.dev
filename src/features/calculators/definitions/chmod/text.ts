import type { CalculatorText } from '../../types'

export const chmodText: CalculatorText = {
  en: {
    title: 'chmod calculator',
    short: 'Linux file permissions as a number, as letters and as a command.',
    description:
      'Pick what the owner, the group and everyone else can do. Get the command to run and a warning when a file is open to everyone.',
    fields: { owner: 'Owner', group: 'Group', others: 'Everyone else' },
    results: { command: 'Command', symbolic: 'Symbolic form', check: 'Check' },
    messages: {
      worldWritable: 'Anyone can change this file',
      fine: 'No write access for everyone',
    },
    notes: [
      '644 suits ordinary files, 755 suits programs and directories, and 600 suits private keys.',
      'On a directory, x means permission to enter it. Without x, r only shows the names.',
      'Avoid 777. If a service cannot read a file, change its owner or group instead.',
    ],
  },
  sr: {
    title: 'chmod kalkulator',
    short: 'Linux dozvole za fajl kao broj, kao slova i kao komanda.',
    description:
      'Izaberi šta smeju vlasnik, grupa i svi ostali. Dobijaš komandu za pokretanje i upozorenje kad je fajl otvoren svima.',
    fields: { owner: 'Vlasnik', group: 'Grupa', others: 'Svi ostali' },
    results: { command: 'Komanda', symbolic: 'Simbolički zapis', check: 'Provera' },
    messages: { worldWritable: 'Bilo ko može da izmeni fajl', fine: 'Ostali ne mogu da pišu' },
    notes: [
      '644 je za obične fajlove, 755 za programe i foldere, a 600 za privatne ključeve.',
      'Na folderu x znači dozvolu za ulazak. Bez x, r prikazuje samo imena.',
      'Izbegavaj 777. Ako servis ne može da pročita fajl, promeni vlasnika ili grupu.',
    ],
  },
}
