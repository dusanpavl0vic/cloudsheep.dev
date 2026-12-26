import type { ArtName } from '@/components/ui/Art'
import type { Localized } from '@/i18n/config'

export interface NoteCopy {
  tag: string
  title: string
  lead: string
  body: string[]
}

export interface Note {
  slug: string
  date: string
  minutes: number
  art: ArtName
  copy: Localized<NoteCopy>
}

/** Najnovija beleška je prva. */
export const NOTES: readonly Note[] = [
  {
    slug: 'reading-threads-from-the-kernel',
    date: '2026-12-26',
    minutes: 2,
    art: 'kernel',
    copy: {
      en: {
        tag: 'Linux',
        title: 'Reading threads from inside the kernel',
        lead: 'Listing the threads of a process looks like a loop. The hard part is when you are allowed to copy the result.',
        body: [
          'The kernel keeps every thread as a task_struct, and for_each_thread walks through them. While you walk, threads can end. An RCU read lock makes sure that the memory you are looking at does not disappear under you.',
          'That lock has a price: code that holds it must not sleep. Copying to user space can sleep, because the target page may not be in memory yet and the kernel has to fetch it first.',
          'So the work is split in two. Under the lock, the data goes into a buffer that belongs to the kernel. After the lock is released, copy_to_user moves the whole buffer to the program that asked.',
          'The same order works in both versions of the project, the system call and the module. Allocate first, read under the lock, release, then copy.',
        ],
      },
      sr: {
        tag: 'Linux',
        title: 'Čitanje niti iz kernela',
        lead: 'Ispisati niti jednog procesa deluje kao obična petlja. Teži deo je kada smeš da kopiraš rezultat.',
        body: [
          'Kernel svaku nit čuva kao task_struct, a for_each_thread prolazi kroz njih. Dok prolaziš, niti mogu da se završe. RCU zaštita garantuje da memorija koju čitaš neće nestati u tom trenutku.',
          'Ta zaštita ima cenu: kod koji je drži ne sme da spava. Kopiranje u korisnički prostor može da spava, jer ciljna stranica možda još nije u memoriji, pa kernel prvo mora da je dovuče.',
          'Zato je posao podeljen na dva dela. Pod zaštitom podaci idu u bafer koji pripada kernelu. Kad se zaštita otpusti, copy_to_user prebaci ceo bafer programu koji ga je tražio.',
          'Isti redosled važi u obe verzije projekta, i u sistemskom pozivu i u modulu. Prvo zauzmi memoriju, čitaj pod zaštitom, otpusti je, pa kopiraj.',
        ],
      },
    },
  },
  {
    slug: 'replaying-f1-telemetry',
    date: '2026-10-14',
    minutes: 1,
    art: 'care',
    copy: {
      en: {
        tag: 'IoT',
        title: 'Replaying F1 telemetry over MQTT',
        lead: 'How a replay service turns recorded race data into a live stream the rest of the system can trust.',
        body: [
          'Live race data is hard to test against, so the platform starts with a replay service. It reads recorded telemetry and publishes it to MQTT at the original pace, so every other service sees what it would see on race day.',
          'Normalization happens in its own service. Each message is checked, typed and turned into an event, which keeps the race-state service small and easy to reason about.',
        ],
      },
      sr: {
        tag: 'IoT',
        title: 'Puštanje F1 telemetrije preko MQTT-a',
        lead: 'Kako servis za reprodukciju pretvara snimljenu trku u tok podataka na koji ostatak sistema može da se osloni.',
        body: [
          'Sistem je teško testirati na pravoj trci, pa platforma počinje servisom za reprodukciju. On čita snimljenu telemetriju i šalje je na MQTT originalnim tempom, tako da svi ostali servisi vide isto što bi videli na dan trke.',
          'Normalizacija je u zasebnom servisu. Svaka poruka se proveri, tipizira i pretvori u događaj, pa servis za stanje trke ostaje mali i razumljiv.',
        ],
      },
    },
  },
  {
    slug: 'one-docker-compose',
    date: '2026-09-02',
    minutes: 1,
    art: 'ship',
    copy: {
      en: {
        tag: 'DevOps',
        title: 'One docker compose for the whole system',
        lead: 'Why a project should start with a single command that brings everything up.',
        body: [
          'A new developer, a reviewer or a client should be able to run the product with one command. That is the rule, and docker compose is how it holds.',
          'Databases, brokers and services all live in one file, with health checks so services wait for what they need.',
        ],
      },
      sr: {
        tag: 'DevOps',
        title: 'Jedan docker compose za ceo sistem',
        lead: 'Zašto projekat treba da se pokrene jednom komandom koja podiže sve.',
        body: [
          'Nov programer, recenzent ili klijent treba da pokrene proizvod jednom komandom. To je pravilo, a docker compose ga čini mogućim.',
          'Baze, brokeri i servisi su u jednom fajlu, sa proverama spremnosti, pa servisi čekaju ono što im treba.',
        ],
      },
    },
  },
  {
    slug: 'three-databases-one-layer',
    date: '2026-08-19',
    minutes: 1,
    art: 'api',
    copy: {
      en: {
        tag: 'Architecture',
        title: 'Three databases behind one layer',
        lead: 'Neo4j for the graph, MongoDB for documents, Redis for speed, and one layer so the app does not care.',
        body: [
          'BookSphere needed recommendations, flexible documents and fast presence data. Each database does one of those well.',
          'A single drivers layer hides the connections, so controllers and services only ever talk to repositories.',
        ],
      },
      sr: {
        tag: 'Arhitektura',
        title: 'Tri baze iza jednog sloja',
        lead: 'Neo4j za graf, MongoDB za dokumente, Redis za brzinu, i jedan sloj zbog kog aplikaciju to ne zanima.',
        body: [
          'BookSphere-u su trebale preporuke, fleksibilni dokumenti i brzi podaci o prisutnosti. Svaka baza jedno od toga radi dobro.',
          'Jedan sloj sa drajverima krije konekcije, pa kontroleri i servisi razgovaraju samo sa repozitorijumima.',
        ],
      },
    },
  },
  {
    slug: 'weekly-staging-releases',
    date: '2026-07-08',
    minutes: 1,
    art: 'build',
    copy: {
      en: {
        tag: 'Process',
        title: 'Why projects should ship to staging weekly',
        lead: 'A working link every week beats a status report every week.',
        body: [
          'Each week ends with a new build on a staging link. Clients click through the real thing instead of reading about it.',
          'Small releases keep risk small, and feedback arrives while changes are still cheap.',
        ],
      },
      sr: {
        tag: 'Proces',
        title: 'Zašto projekat treba da ide na staging svake nedelje',
        lead: 'Link koji radi svake nedelje vredi više od nedeljnog izveštaja.',
        body: [
          'Svaka nedelja se završava novom verzijom na staging linku. Klijent isproba pravu stvar umesto da čita o njoj.',
          'Mala izdanja drže rizik malim, a povratna informacija stiže dok su izmene još jeftine.',
        ],
      },
    },
  },
]

export const getNote = (slug: string) => NOTES.find((note) => note.slug === slug)
